import type { ReactNode } from "react";
import { Check } from "lucide-react";

interface FormFieldProps {
  id: string;
  label: string;
  count: number;
  min: number;
  max?: number;
  error?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  count,
  min,
  max,
  error,
  children,
}: FormFieldProps) {
  const hasError = Boolean(error);
  const isOverMax = max !== undefined && count > max;
  const isMet = count >= min && !isOverMax;

  let counterTone = "text-ink-muted";
  if (hasError || isOverMax) {
    counterTone = "text-status-thrash";
  } else if (isMet) {
    counterTone = "text-status-publish";
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        <span
          className={`inline-flex items-center gap-1 text-xs font-medium tabular-nums ${counterTone}`}
        >
          {isMet && !hasError && <Check className="size-3.5" aria-hidden="true" />}
          <span>
            {count} / {min} min{max !== undefined ? ` (${max} max)` : ""}
          </span>
        </span>
      </div>

      {children}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="m-0 text-xs font-medium text-status-thrash"
        >
          {error}
        </p>
      )}
    </div>
  );
}
