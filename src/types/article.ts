export type ArticleStatus = "publish" | "draft" | "thrash";

export interface Article {
  id: number;
  title: string;
  content: string;
  category: string;
  status: ArticleStatus;
}

export interface ArticlePayload {
  title: string;
  content: string;
  category: string;
  status: ArticleStatus;
}

export interface PaginatedArticles {
  items: Article[];
  total: number;
  limit: number;
  offset: number;
}

export type ArticleFieldErrorKey =
  | keyof ArticlePayload
  | "id"
  | "limit"
  | "offset";

export type ArticleValidationErrors = Partial<
  Record<ArticleFieldErrorKey, string>
>;

export interface ApiErrorBody {
  error?: string;
  errors?: ArticleValidationErrors;
}
