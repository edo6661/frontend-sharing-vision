import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { NavItemsList } from "./NavItemsList";

export function MobileNav() {
  const location = useLocation();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const mobileMenuOpen = openMenuPath === location.pathname;

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenuPath(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-rail/95 backdrop-blur-xs md:hidden">
      <div className="flex h-14 items-center justify-between px-4">
        <BrandMark compact />

        <button
          type="button"
          onClick={() =>
            setOpenMenuPath((prev) =>
              prev === location.pathname ? null : location.pathname,
            )
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-primary-nav"
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors duration-150 hover:bg-surface-subtle"
        >
          {mobileMenuOpen ? (
            <X className="size-4" aria-hidden="true" />
          ) : (
            <Menu className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Primary"
          className="border-t border-border bg-rail px-3 py-3"
        >
          <NavItemsList />
        </nav>
      )}
    </header>
  );
}
