import { ARTICLE_TABS } from "../../constants/article";
import type { ArticleStatus } from "../../types/article";

interface StatusTabsProps {
  activeStatus: ArticleStatus;
  onChange: (status: ArticleStatus) => void;
  disabled?: boolean;
}

export function StatusTabs({
  activeStatus,
  onChange,
  disabled = false,
}: StatusTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Article status filter"
      className="flex items-center gap-1 overflow-x-auto overflow-y-hidden border-b border-border"
    >
      {ARTICLE_TABS.map((tab) => {
        const isActive = tab.status === activeStatus;
        return (
          <button
            key={tab.status}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={disabled}
            onClick={() => onChange(tab.status)}
            className={`relative inline-flex min-h-10 shrink-0 items-center border-b-2 px-4 py-2 text-sm transition-colors duration-150 ${
              isActive
                ? "border-accent font-semibold text-accent"
                : "border-transparent font-medium text-ink-secondary hover:border-border-strong hover:text-ink"
            } disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
