import { PageHeader } from "../components/PageHeader";

export function PreviewPage() {
  return (
    <section className="space-y-6">
      <PageHeader
        title="Preview"
        description="Reader view of published articles."
      />

      <div className="rounded-lg border border-border bg-surface p-6 text-sm text-ink-secondary">
        Published articles reader feed and pagination will be rendered here.
      </div>
    </section>
  );
}
