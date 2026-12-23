import { Link } from "react-router-dom";

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <Link
      to="/"
      className={`flex items-center text-ink no-underline ${
        compact ? "gap-2" : "gap-2.5"
      }`}
    >
      <span
        className={`flex items-center justify-center rounded-md bg-accent text-surface font-serif font-bold ${
          compact ? "size-7 text-sm" : "size-8 text-base"
        }`}
        aria-hidden="true"
      >
        P
      </span>
      <span
        className={`font-serif font-semibold tracking-tight ${
          compact ? "text-base" : "text-lg"
        }`}
      >
        Post Article
      </span>
    </Link>
  );
}
