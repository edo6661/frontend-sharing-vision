import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { PageHeader } from "../components/PageHeader";

export function AllPostsPage() {
  return (
    <section className="space-y-6">
      <PageHeader
        title="All Posts"
        description="Manage published articles, drafts, and trashed entries."
        actions={
          <Link
            to="/posts/new"
            className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-surface no-underline transition-colors duration-150 hover:bg-accent-hover"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Add New</span>
          </Link>
        }
      />

      <div className="rounded-lg border border-border bg-surface p-6 text-sm text-ink-secondary">
        Article management table and status tabs will be rendered here.
      </div>
    </section>
  );
}
