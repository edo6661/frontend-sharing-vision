import { Link } from "react-router-dom";

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <Link
      to="/"
      className="inline-flex items-center text-ink no-underline"
    >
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
