import { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Pencil, Plus, Trash2 } from "lucide-react";
import type { Article, ArticleStatus } from "../../types/article";

interface PostsTableProps {
  articles: Article[];
  activeStatus: ArticleStatus;
  isLoading: boolean;
  busyArticleId: number | null;
  onThrash: (article: Article) => Promise<void>;
  onDeletePermanently: (article: Article) => Promise<void>;
}

function emptyCopyForStatus(status: ArticleStatus): {
  title: string;
  description: string;
  showCreateAction: boolean;
} {
  if (status === "publish") {
    return {
      title: "No published articles yet",
      description: "Publish an article to make it visible on the blog preview.",
      showCreateAction: true,
    };
  }
  if (status === "draft") {
    return {
      title: "No draft articles",
      description: "Save works in progress as drafts before publishing.",
      showCreateAction: true,
    };
  }
  return {
    title: "Trash is empty",
    description: "Articles moved to trash will appear here for editing or removal.",
    showCreateAction: false,
  };
}

export function PostsTable({
  articles,
  activeStatus,
  isLoading,
  busyArticleId,
  onThrash,
  onDeletePermanently,
}: PostsTableProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading articles"
        className="overflow-hidden rounded-lg border border-border bg-surface"
      >
        <div className="divide-y divide-border">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 px-5 py-4"
            >
              <div className="h-4 w-2/5 animate-pulse rounded bg-surface-subtle" />
              <div className="h-5 w-24 animate-pulse rounded bg-surface-subtle" />
              <div className="h-8 w-20 animate-pulse rounded bg-surface-subtle" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (articles.length === 0) {
    const empty = emptyCopyForStatus(activeStatus);
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-surface px-6 py-14 text-center">
        <div className="mb-3 flex size-10 items-center justify-center rounded-full border border-border bg-surface-subtle text-ink-secondary">
          <FileText className="size-5" aria-hidden="true" />
        </div>
        <h2 className="m-0 font-serif text-lg font-semibold text-ink">
          {empty.title}
        </h2>
        <p className="mt-1.5 mb-0 max-w-sm text-sm text-ink-secondary">
          {empty.description}
        </p>
        {empty.showCreateAction && (
          <Link
            to="/posts/new"
            className="mt-5 inline-flex min-h-9 items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-medium text-surface no-underline transition-colors duration-150 hover:bg-accent-hover"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Write Article</span>
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-surface">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-surface-subtle">
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold tracking-wider text-ink-secondary uppercase sm:px-5"
            >
              Title
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold tracking-wider text-ink-secondary uppercase sm:w-44 sm:px-5"
            >
              Category
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold tracking-wider text-ink-secondary uppercase sm:w-44 sm:px-5"
            >
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {articles.map((article) => {
            const isRowBusy = busyArticleId === article.id;
            const isConfirmingDelete = confirmDeleteId === article.id;

            return (
              <tr
                key={article.id}
                className="transition-colors duration-150 hover:bg-canvas/60"
              >
                <td className="px-4 py-3.5 align-middle sm:px-5">
                  <Link
                    to={`/posts/${article.id}/edit`}
                    className="font-medium text-ink no-underline transition-colors duration-150 hover:text-accent"
                  >
                    {article.title}
                  </Link>
                </td>
                <td className="px-4 py-3.5 align-middle sm:px-5">
                  <span className="inline-flex items-center rounded-md border border-border bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                    {article.category}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-right align-middle sm:px-5">
                  {isConfirmingDelete ? (
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={async () => {
                          await onDeletePermanently(article);
                          setConfirmDeleteId(null);
                        }}
                        className="inline-flex min-h-8 items-center rounded-md bg-status-thrash px-2.5 text-xs font-semibold text-surface transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isRowBusy ? "Deleting..." : "Confirm"}
                      </button>
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => setConfirmDeleteId(null)}
                        className="inline-flex min-h-8 items-center rounded-md border border-border bg-surface px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="inline-flex items-center justify-end gap-1">
                      <Link
                        to={`/posts/${article.id}/edit`}
                        aria-label={`Edit ${article.title}`}
                        title="Edit article"
                        className="inline-flex size-9 items-center justify-center rounded-md text-ink-secondary no-underline transition-colors duration-150 hover:bg-surface-subtle hover:text-accent"
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                      </Link>

                      {activeStatus === "thrash" ? (
                        <button
                          type="button"
                          disabled={isRowBusy}
                          onClick={() => setConfirmDeleteId(article.id)}
                          aria-label={`Delete permanently ${article.title}`}
                          title="Delete permanently"
                          className="inline-flex size-9 items-center justify-center rounded-md text-ink-secondary transition-colors duration-150 hover:bg-status-thrash-bg hover:text-status-thrash disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={isRowBusy}
                          onClick={() => onThrash(article)}
                          aria-label={`Move ${article.title} to trash`}
                          title="Move to trash"
                          className="inline-flex size-9 items-center justify-center rounded-md text-ink-secondary transition-colors duration-150 hover:bg-status-thrash-bg hover:text-status-thrash disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
