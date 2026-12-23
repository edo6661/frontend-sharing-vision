import type {
  ApiErrorBody,
  Article,
  ArticlePayload,
  ArticleStatus,
  ArticleValidationErrors,
  PaginatedArticles,
} from "../types/article";

const DEFAULT_API_BASE_URL = "http://localhost:8080";

function resolveBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim();
  const base = configured && configured.length > 0 ? configured : DEFAULT_API_BASE_URL;
  return base.replace(/\/+$/, "");
}

const API_BASE_URL = resolveBaseUrl();

export class ArticleApiError extends Error {
  readonly status: number;
  readonly fieldErrors: ArticleValidationErrors;

  constructor(
    message: string,
    status: number,
    fieldErrors: ArticleValidationErrors = {},
  ) {
    super(message);
    this.name = "ArticleApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export function isArticleApiError(error: unknown): error is ArticleApiError {
  return error instanceof ArticleApiError;
}

async function parseJsonSafely<T>(response: Response): Promise<T | null> {
  const text = await response.text();
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

function defaultMessageForStatus(status: number): string {
  if (status === 400) {
    return "Validation failed. Please review the highlighted fields.";
  }
  if (status === 404) {
    return "The requested article could not be found.";
  }
  if (status === 503) {
    return "The article service is temporarily unavailable.";
  }
  return `Request failed with status ${status}.`;
}

async function request<T>(
  path: string,
  init?: RequestInit,
): Promise<{ data: T; response: Response }> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    if (init?.signal?.aborted) {
      throw new DOMException("The operation was aborted.", "AbortError");
    }
    throw new ArticleApiError(
      "Unable to reach the server. Please verify that the API is running.",
      0,
    );
  }

  if (!response.ok) {
    const errorBody = await parseJsonSafely<ApiErrorBody>(response);
    const message =
      errorBody?.error?.trim() || defaultMessageForStatus(response.status);
    const fieldErrors = errorBody?.errors ?? {};
    throw new ArticleApiError(message, response.status, fieldErrors);
  }

  const data = (await parseJsonSafely<T>(response)) as T;
  return { data, response };
}

export async function getArticles(
  limit: number,
  offset: number,
  status?: ArticleStatus,
  signal?: AbortSignal,
): Promise<PaginatedArticles> {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const { data, response } = await request<Article[]>(
    `/article/${limit}/${offset}${query}`,
    {
      method: "GET",
      signal,
    },
  );

  const items = Array.isArray(data) ? data : [];
  const totalHeader = response.headers.get("X-Total-Count");
  const parsedTotal = totalHeader !== null ? Number.parseInt(totalHeader, 10) : Number.NaN;
  const total = Number.isFinite(parsedTotal) && parsedTotal >= 0 ? parsedTotal : items.length;

  return {
    items,
    total,
    limit,
    offset,
  };
}

export async function getArticleById(
  id: number,
  signal?: AbortSignal,
): Promise<Article> {
  const { data } = await request<Article>(`/article/${id}`, {
    method: "GET",
    signal,
  });
  return data;
}

export async function createArticle(payload: ArticlePayload): Promise<void> {
  await request<Record<string, never>>("/article/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateArticle(
  id: number,
  payload: ArticlePayload,
): Promise<void> {
  await request<Record<string, never>>(`/article/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteArticle(id: number): Promise<void> {
  await request<Record<string, never>>(`/article/${id}`, {
    method: "DELETE",
  });
}
