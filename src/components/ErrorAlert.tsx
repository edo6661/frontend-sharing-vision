import type { ReactNode } from "react";
import { AlertCircle, RotateCw } from "lucide-react";

interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
  actions?: ReactNode;
}

export function ErrorAlert({ message, onRetry, actions }: ErrorAlertProps) {
  const hasActions = Boolean(onRetry || actions);

  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-lg border border-status-thrash/30 bg-status-thrash-bg px-4 py-3 text-sm text-status-thrash sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>

      {hasActions && (
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-status-thrash/30 bg-surface px-3 text-xs font-semibold text-status-thrash transition-colors duration-150 hover:bg-status-thrash-bg"
            >
              <RotateCw className="size-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
          {actions}
        </div>
      )}
    </div>
  );
}
