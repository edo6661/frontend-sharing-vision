import type { ArticleStatus } from "../types/article";

export const DEFAULT_PAGE_LIMIT = 10;
export const PREVIEW_PAGE_LIMIT = 5;
export const PREVIEW_EXCERPT_LENGTH = 360;

export const ARTICLE_LIMITS = {
  TITLE_MIN: 20,
  TITLE_MAX: 200,
  CONTENT_MIN: 200,
  CATEGORY_MIN: 3,
  CATEGORY_MAX: 100,
} as const;

export interface ArticleTabOption {
  status: ArticleStatus;
  label: string;
}

export const ARTICLE_TABS: ArticleTabOption[] = [
  { status: "publish", label: "Published" },
  { status: "draft", label: "Drafts" },
  { status: "thrash", label: "Trashed" },
];

export function parseArticleStatusParam(value: string | null): ArticleStatus {
  if (value === "draft" || value === "thrash" || value === "publish") {
    return value;
  }
  return "publish";
}

export function fieldControlClassName(hasError: boolean): string {
  return `w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-surface-subtle ${
    hasError
      ? "border-status-thrash"
      : "border-border-strong focus:border-accent"
  }`;
}
