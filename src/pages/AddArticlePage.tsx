import { PageHeader } from "../components/PageHeader";

export function AddArticlePage() {
  return (
    <section className="space-y-6">
      <PageHeader
        title="Add New Article"
        backTo="/"
        backLabel="Back to All Posts"
      />

      <div className="rounded-lg border border-border bg-surface p-6 text-sm text-ink-secondary">
        Article composer form will be rendered here.
      </div>
    </section>
  );
}
