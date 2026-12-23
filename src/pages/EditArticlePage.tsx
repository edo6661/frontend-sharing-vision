import { useParams } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";

export function EditArticlePage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section className="space-y-6">
      <PageHeader
        title={id ? `Edit Article #${id}` : "Edit Article"}
        backTo="/"
        backLabel="Back to All Posts"
      />

      <div className="rounded-lg border border-border bg-surface p-6 text-sm text-ink-secondary">
        Article editor form will be rendered here.
      </div>
    </section>
  );
}
