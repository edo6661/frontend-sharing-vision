import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PaginationProps {
  total: number;
  limit: number;
  offset: number;
  onPageChange: (nextOffset: number) => void;
  isLoading?: boolean;
  itemLabel?: string;
}

type PageToken = number | "ellipsis-start" | "ellipsis-end";

function buildPageTokens(currentPage: number, totalPages: number): PageToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const tokens: PageToken[] = [1];
  const windowStart = Math.max(2, currentPage - 1);
  const windowEnd = Math.min(totalPages - 1, currentPage + 1);

  if (windowStart > 2) {
    tokens.push("ellipsis-start");
  }

  for (let page = windowStart; page <= windowEnd; page += 1) {
    tokens.push(page);
  }

  if (windowEnd < totalPages - 1) {
    tokens.push("ellipsis-end");
  }

  tokens.push(totalPages);
  return tokens;
}

export function Pagination({
  total,
  limit,
  offset,
  onPageChange,
  isLoading = false,
  itemLabel = "articles",
}: PaginationProps) {
  const safeLimit = Math.max(1, limit);
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Math.floor(offset / safeLimit) + 1),
  );

  const rangeStart = total === 0 ? 0 : (currentPage - 1) * safeLimit + 1;
  const rangeEnd = Math.min(total, currentPage * safeLimit);
  const canGoPrev = currentPage > 1 && !isLoading;
  const canGoNext = currentPage < totalPages && !isLoading;
  const pageTokens = buildPageTokens(currentPage, totalPages);

  function goToPage(page: number) {
    if (isLoading || page < 1 || page > totalPages || page === currentPage) {
      return;
    }
    onPageChange((page - 1) * safeLimit);
  }

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="m-0 text-sm text-ink-secondary tabular-nums">
        {total === 0 ? (
          <>Showing 0 {itemLabel}</>
        ) : (
          <>
            Showing <span className="font-semibold text-ink">{rangeStart}</span>
            –<span className="font-semibold text-ink">{rangeEnd}</span> of{" "}
            <span className="font-semibold text-ink">{total}</span> {itemLabel}
          </>
        )}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => goToPage(currentPage - 1)}
          disabled={!canGoPrev}
          aria-label="Previous page"
          className="inline-flex min-h-9 items-center gap-1 rounded-md border border-border bg-surface px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <ol className="m-0 flex list-none items-center gap-1 p-0">
          {pageTokens.map((token) => {
            if (typeof token !== "number") {
              return (
                <li
                  key={token}
                  aria-hidden="true"
                  className="inline-flex min-h-9 min-w-7 items-center justify-center text-sm text-ink-muted"
                >
                  …
                </li>
              );
            }

            const isCurrent = token === currentPage;
            return (
              <li key={token}>
                <button
                  type="button"
                  onClick={() => goToPage(token)}
                  disabled={isLoading}
                  aria-current={isCurrent ? "page" : undefined}
                  aria-label={`Page ${token}`}
                  className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border px-2.5 text-sm tabular-nums transition-colors duration-150 ${
                    isCurrent
                      ? "border-accent bg-accent font-semibold text-surface"
                      : "border-border bg-surface font-medium text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                  } disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  {token}
                </button>
              </li>
            );
          })}
        </ol>

        <button
          type="button"
          onClick={() => goToPage(currentPage + 1)}
          disabled={!canGoNext}
          aria-label="Next page"
          className="inline-flex min-h-9 items-center gap-1 rounded-md border border-border bg-surface px-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
