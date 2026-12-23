import { NavLink } from "react-router-dom";
import { NAVIGATION_ITEMS } from "./navigationItems";

function navLinkClassName(isActive: boolean): string {
  const base =
    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-150";
  if (isActive) {
    return `${base} bg-surface text-ink font-semibold border border-border shadow-2xs`;
  }
  return `${base} text-ink-secondary font-medium border border-transparent hover:bg-surface/65 hover:text-ink`;
}

export function NavItemsList() {
  return (
    <ul className="m-0 flex list-none flex-col gap-1 p-0">
      {NAVIGATION_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) => navLinkClassName(isActive)}
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`size-4 shrink-0 ${
                      isActive
                        ? "text-accent"
                        : "text-ink-muted group-hover:text-ink-secondary"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}
