import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import { ErrorAlert } from "../components/ErrorAlert";
import { PageHeader } from "../components/PageHeader";
import { Pagination } from "../components/Pagination";
import { PostsTable } from "../components/posts/PostsTable";
import { StatusTabs } from "../components/posts/StatusTabs";
import {
  DEFAULT_PAGE_LIMIT,
  parseArticleStatusParam,
} from "../constants/article";
import {
  deleteArticle,
  getArticles,
  isArticleApiError,
  updateArticle,
} from "../services/articleApi";
import type { Article, ArticleStatus } from "../types/article";

export function AllPostsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeStatus = parseArticleStatusParam(searchParams.get("status"));

  const [offset, setOffset] = useState(0);
  const [articles, setArticles] = useState<Article[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [busyArticleId, setBusyArticleId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadArticles() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const result = await getArticles(
          DEFAULT_PAGE_LIMIT,
          offset,
          activeStatus,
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
          : "Failed to load articles.";
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadArticles();

    return () => {
      controller.abort();
    };
  }, [activeStatus, offset, reloadNonce]);

  const handleTabChange = useCallback(
    (nextStatus: ArticleStatus) => {
      if (nextStatus === activeStatus) {
        return;
      }
      setOffset(0);
      setErrorMessage(null);
      if (nextStatus === "publish") {
        setSearchParams({});
      } else {
        setSearchParams({ status: nextStatus });
      }
    },
    [activeStatus, setSearchParams],
  );

  const refreshAfterRowRemoval = useCallback(() => {
    if (articles.length === 1 && offset > 0) {
      setOffset((prev) => Math.max(0, prev - DEFAULT_PAGE_LIMIT));
      return;
    }
    setReloadNonce((prev) => prev + 1);
  }, [articles.length, offset]);

  const handleThrash = useCallback(
    async (article: Article) => {
      setBusyArticleId(article.id);
      setErrorMessage(null);
      try {
        await updateArticle(article.id, {
          title: article.title,
          content: article.content,
          category: article.category,
          status: "thrash",
        });
        refreshAfterRowRemoval();
      } catch (error) {
        const message = isArticleApiError(error)
          ? error.message
          : "Failed to move article to trash.";
        setErrorMessage(message);
      } finally {
        setBusyArticleId(null);
      }
    },
    [refreshAfterRowRemoval],
  );

  const handleDeletePermanently = useCallback(
    async (article: Article) => {
      setBusyArticleId(article.id);
      setErrorMessage(null);
      try {
        await deleteArticle(article.id);
        refreshAfterRowRemoval();
      } catch (error) {
        const message = isArticleApiError(error)
          ? error.message
          : "Failed to delete article permanently.";
        setErrorMessage(message);
      } finally {
        setBusyArticleId(null);
      }
    },
    [refreshAfterRowRemoval],
  );

  return (
    <section className="space-y-6">
      <PageHeader
        title="All Posts"
        description="Manage published articles, drafts, and trashed entries."
        actions={
          <Link
            to="/posts/new"
            className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-surface no-underline transition-colors duration-150 hover:bg-accent-hover"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Add New</span>
          </Link>
        }
      />

      <StatusTabs
        activeStatus={activeStatus}
        onChange={handleTabChange}
        disabled={busyArticleId !== null}
      />

      {errorMessage && (
        <ErrorAlert
          message={errorMessage}
          onRetry={() => setReloadNonce((prev) => prev + 1)}
        />
      )}

      <div role="tabpanel" className="space-y-4">
        <PostsTable
          articles={articles}
          activeStatus={activeStatus}
          isLoading={isLoading}
          busyArticleId={busyArticleId}
          onThrash={handleThrash}
          onDeletePermanently={handleDeletePermanently}
        />

        {!isLoading && total > 0 && (
          <Pagination
            total={total}
            limit={DEFAULT_PAGE_LIMIT}
            offset={offset}
            onPageChange={setOffset}
            isLoading={isLoading || busyArticleId !== null}
          />
        )}
      </div>
    </section>
  );
}
