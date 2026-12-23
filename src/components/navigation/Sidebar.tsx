import { BrandMark } from "./BrandMark";
import { NavItemsList } from "./NavItemsList";

export function Sidebar() {
  return (
    <aside className="hidden md:sticky md:top-0 md:flex md:h-dvh md:w-60 md:shrink-0 md:flex-col md:overflow-y-auto border-r border-border bg-rail">
      <div className="flex h-16 items-center border-b border-border px-5">
        <BrandMark />
      </div>

      <nav aria-label="Primary" className="flex-1 px-3 py-5">
        <NavItemsList />
      </nav>
    </aside>
  );
}
