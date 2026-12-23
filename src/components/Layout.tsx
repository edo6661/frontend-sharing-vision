import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MobileNav } from "./navigation/MobileNav";
import { Sidebar } from "./navigation/Sidebar";
import { resolvePageTitle } from "./navigation/navigationItems";

export function Layout() {
  const location = useLocation();

  useEffect(() => {
    document.title = resolvePageTitle(location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-dvh bg-canvas text-ink md:flex">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileNav />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 px-4 py-6 outline-none sm:px-8 sm:py-8 lg:px-10 lg:py-10"
        >
          <div className="mx-auto w-full max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
