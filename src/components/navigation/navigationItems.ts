import type { LucideIcon } from "lucide-react";
import { BookOpen, FileText, SquarePen } from "lucide-react";

export interface NavigationItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { to: "/", label: "All Posts", icon: FileText, end: true },
  { to: "/posts/new", label: "Add New", icon: SquarePen },
  { to: "/preview", label: "Preview", icon: BookOpen },
];

export function resolvePageTitle(pathname: string): string {
  if (pathname === "/") {
    return "All Posts | Post Article";
  }
  if (pathname === "/posts/new") {
    return "Add New Article | Post Article";
  }
  if (pathname.startsWith("/posts/") && pathname.endsWith("/edit")) {
    return "Edit Article | Post Article";
  }
  if (pathname === "/preview") {
    return "Preview | Post Article";
  }
  return "Post Article";
}
