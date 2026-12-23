import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  backTo?: string;
  backLabel?: string;
  actions?: ReactNode;
}

export function PageHeader({
  title,
  description,
  backTo,
  backLabel = "Back",
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1.5">
        {backTo && (
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary no-underline transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        )}

        <h1 className="m-0 font-serif text-3xl font-semibold tracking-tight text-ink">
          {title}
        </h1>

        {description && (
          <p className="m-0 text-sm text-ink-secondary">{description}</p>
        )}
      </div>

      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}
