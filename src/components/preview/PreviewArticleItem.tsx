import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp, Pencil } from "lucide-react";
import { PREVIEW_EXCERPT_LENGTH } from "../../constants/article";
import type { Article } from "../../types/article";

interface PreviewArticleItemProps {
  article: Article;
}

function buildExcerpt(content: string, maxLength: number): string {
  if (content.length <= maxLength) {
    return content;
  }
  const sliced = content.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");
  const cutIndex = lastSpace > maxLength * 0.7 ? lastSpace : maxLength;
  return `${sliced.slice(0, cutIndex).trimEnd()}…`;
}

export function PreviewArticleItem({ article }: PreviewArticleItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isTruncatable = article.content.length > PREVIEW_EXCERPT_LENGTH;
  const displayedContent =
    isTruncatable && !isExpanded
      ? buildExcerpt(article.content, PREVIEW_EXCERPT_LENGTH)
      : article.content;

  return (
    <article className="py-8 first:pt-0 last:pb-0">
      <header className="space-y-3">
        <h2 className="m-0 font-serif text-2xl leading-snug font-semibold tracking-tight text-ink sm:text-[1.75rem]">
          {article.title}
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-md border border-border bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
            {article.category}
          </span>

          <Link
            to={`/posts/${article.id}/edit`}
            aria-label={`Edit ${article.title}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted no-underline transition-colors duration-150 hover:text-accent"
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            <span>Edit</span>
          </Link>
        </div>
      </header>

      <div className="mt-5 max-w-[68ch]">
        <p className="m-0 font-serif text-[1.0625rem] leading-[1.75] whitespace-pre-line text-ink-secondary">
          {displayedContent}
        </p>

        {isTruncatable && (
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="mt-4 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-accent transition-colors duration-150 hover:border-accent-border hover:bg-accent-soft"
          >
            <span>{isExpanded ? "Show less" : "Read more"}</span>
            {isExpanded ? (
              <ChevronUp className="size-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="size-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </article>
  );
}
