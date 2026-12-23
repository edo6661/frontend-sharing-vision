import { BrandMark } from "./BrandMark";
import { NavItemsList } from "./NavItemsList";

export function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-60 md:shrink-0 md:flex-col border-r border-border bg-rail">
      <div className="flex h-16 items-center border-b border-border px-5">
        <BrandMark />
      </div>

      <nav aria-label="Primary" className="flex-1 px-3 py-5">
        <NavItemsList />
      </nav>

      <div className="border-t border-border px-5 py-4 text-xs text-ink-muted">
        Editorial Workspace
      </div>
    </aside>
  );
}
