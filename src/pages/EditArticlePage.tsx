import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArticleForm } from "../components/ArticleForm";
import { ErrorAlert } from "../components/ErrorAlert";
import { PageHeader } from "../components/PageHeader";
import { useArticleSubmit } from "../hooks/useArticleSubmit";
import {
  getArticleById,
  isArticleApiError,
  updateArticle,
} from "../services/articleApi";
import type { Article, ArticlePayload, ArticleStatus } from "../types/article";

function statusBadgeStyle(status: ArticleStatus): {
  label: string;
  className: string;
} {
  if (status === "publish") {
    return {
      label: "Published",
      className:
        "border-status-publish/25 bg-status-publish-bg text-status-publish",
    };
  }
  if (status === "draft") {
    return {
      label: "Draft",
      className: "border-status-draft/25 bg-status-draft-bg text-status-draft",
    };
  }
  return {
    label: "Trashed",
    className: "border-status-thrash/25 bg-status-thrash-bg text-status-thrash",
  };
}

export function EditArticlePage() {
  const { id } = useParams<{ id: string }>();

  const parsedId = id && /^\d+$/.test(id) ? Number.parseInt(id, 10) : Number.NaN;
  const hasValidId = Number.isSafeInteger(parsedId) && parsedId > 0;

  const [article, setArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(hasValidId);
  const [loadError, setLoadError] = useState<string | null>(
    hasValidId ? null : "Invalid article ID.",
  );
  const [reloadNonce, setReloadNonce] = useState(0);

  const updateById = useCallback(
    (payload: ArticlePayload) => updateArticle(parsedId, payload),
    [parsedId],
  );

  const {
    submit,
    isSubmitting,
    submittingStatus,
    errorMessage: submitError,
    fieldErrors,
  } = useArticleSubmit(
    updateById,
    "Failed to update article. Please try again.",
  );

  useEffect(() => {
    if (!hasValidId) {
      return;
    }

    const controller = new AbortController();

    async function loadArticle() {
      setIsLoading(true);
      setLoadError(null);

      try {
        const fetched = await getArticleById(parsedId, controller.signal);
        setArticle(fetched);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        const message = isArticleApiError(error)
          ? error.message
          : "Failed to load article details.";
        setLoadError(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadArticle();

    return () => {
      controller.abort();
    };
  }, [hasValidId, parsedId, reloadNonce]);

  const badge = article ? statusBadgeStyle(article.status) : null;

  return (
    <section className="space-y-6">
      <PageHeader
        title={hasValidId ? `Edit Article #${parsedId}` : "Edit Article"}
        description="Update the article content and publish or save as a draft."
        backTo="/"
        backLabel="Back to All Posts"
        actions={
          badge ? (
            <span
              className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${badge.className}`}
            >
              {badge.label}
            </span>
          ) : undefined
        }
      />

      {isLoading && (
        <div
          aria-busy="true"
          aria-label="Loading article"
          className="space-y-5 rounded-lg border border-border bg-surface p-5 sm:p-8"
        >
          <div className="h-10 w-full animate-pulse rounded bg-surface-subtle" />
          <div className="h-10 w-1/2 animate-pulse rounded bg-surface-subtle" />
          <div className="h-56 w-full animate-pulse rounded bg-surface-subtle" />
        </div>
      )}

      {!isLoading && loadError && (
        <ErrorAlert
          message={loadError}
          onRetry={
            hasValidId ? () => setReloadNonce((prev) => prev + 1) : undefined
          }
          actions={
            <Link
              to="/"
              className="inline-flex min-h-8 items-center rounded-md border border-border bg-surface px-3 text-xs font-semibold text-ink no-underline transition-colors duration-150 hover:bg-surface-subtle"
            >
              Return to All Posts
            </Link>
          }
        />
      )}

      {!isLoading && !loadError && article && (
        <ArticleForm
          key={article.id}
          initialValues={{
            title: article.title,
            content: article.content,
            category: article.category,
          }}
          onSubmit={submit}
          isSubmitting={isSubmitting}
          submittingStatus={submittingStatus}
          errorMessage={submitError}
          fieldErrors={fieldErrors}
        />
      )}
    </section>
  );
}
