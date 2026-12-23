import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Plus } from "lucide-react";
import { ErrorAlert } from "../components/ErrorAlert";
import { PageHeader } from "../components/PageHeader";
import { Pagination } from "../components/Pagination";
import { PreviewArticleItem } from "../components/preview/PreviewArticleItem";
import { PREVIEW_PAGE_LIMIT } from "../constants/article";
import { getArticles, isArticleApiError } from "../services/articleApi";
import type { Article } from "../types/article";

export function PreviewPage() {
  const [offset, setOffset] = useState(0);
  const [articles, setArticles] = useState<Article[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPublishedArticles() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const result = await getArticles(
          PREVIEW_PAGE_LIMIT,
          offset,
          "publish",
          controller.signal,
        );
        setArticles(result.items);
        setTotal(result.total);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        const message = isArticleApiError(error)
          ? error.message
          : "Failed to load published articles.";
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadPublishedArticles();

    return () => {
      controller.abort();
    };
  }, [offset, reloadNonce]);

  function handlePageChange(nextOffset: number) {
    setOffset(nextOffset);
    window.scrollTo({ top: 0 });
  }

  return (
    <section className="space-y-6">
      <PageHeader
        title="Preview"
        description="Published articles presented in an editorial reading layout."
        actions={
          <Link
            to="/posts/new"
            className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink no-underline transition-colors duration-150 hover:bg-surface-subtle"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Write Article</span>
          </Link>
        }
      />

      {errorMessage && (
        <ErrorAlert
          message={errorMessage}
          onRetry={() => setReloadNonce((prev) => prev + 1)}
        />
      )}

      {isLoading && (
        <div
          aria-busy="true"
          aria-label="Loading published articles"
          className="divide-y divide-border rounded-lg border border-border bg-surface p-6 sm:p-10"
        >
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="space-y-4 py-8 first:pt-0 last:pb-0">
              <div className="h-7 w-3/4 animate-pulse rounded bg-surface-subtle" />
              <div className="h-5 w-28 animate-pulse rounded bg-surface-subtle" />
              <div className="space-y-2 pt-2">
                <div className="h-4 w-full animate-pulse rounded bg-surface-subtle" />
                <div className="h-4 w-11/12 animate-pulse rounded bg-surface-subtle" />
                <div className="h-4 w-4/5 animate-pulse rounded bg-surface-subtle" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !errorMessage && articles.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-surface px-6 py-16 text-center">
          <div className="mb-3 flex size-10 items-center justify-center rounded-full border border-border bg-surface-subtle text-ink-secondary">
            <BookOpen className="size-5" aria-hidden="true" />
          </div>
          <h2 className="m-0 font-serif text-lg font-semibold text-ink">
            No published articles yet
          </h2>
          <p className="mt-1.5 mb-0 max-w-sm text-sm text-ink-secondary">
            Publish an article from All Posts or compose a new one to see it
            appear in the blog preview.
          </p>
          <Link
            to="/posts/new"
            className="mt-5 inline-flex min-h-9 items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-medium text-surface no-underline transition-colors duration-150 hover:bg-accent-hover"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Write Article</span>
          </Link>
        </div>
      )}

      {!isLoading && !errorMessage && articles.length > 0 && (
        <div className="space-y-6">
          <div className="divide-y divide-border rounded-lg border border-border bg-surface p-6 sm:p-10">
            {articles.map((article) => (
              <PreviewArticleItem key={article.id} article={article} />
            ))}
          </div>

          {total > 0 && (
            <Pagination
              total={total}
              limit={PREVIEW_PAGE_LIMIT}
              offset={offset}
              onPageChange={handlePageChange}
              isLoading={isLoading}
              itemLabel="published articles"
            />
          )}
        </div>
      )}
    </section>
  );
}
