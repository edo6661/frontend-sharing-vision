import { ArticleForm } from "../components/ArticleForm";
import { PageHeader } from "../components/PageHeader";
import { useArticleSubmit } from "../hooks/useArticleSubmit";
import { createArticle } from "../services/articleApi";

export function AddNewPage() {
  const {
    submit,
    isSubmitting,
    submittingStatus,
    errorMessage,
    fieldErrors,
  } = useArticleSubmit(
    createArticle,
    "Failed to save article. Please try again.",
  );

  return (
    <section className="space-y-6">
      <PageHeader
        title="Add New Article"
        description="Compose an article and publish immediately or save it as a draft."
        backTo="/"
        backLabel="Back to All Posts"
      />

      <ArticleForm
        onSubmit={submit}
        isSubmitting={isSubmitting}
        submittingStatus={submittingStatus}
        errorMessage={errorMessage}
        fieldErrors={fieldErrors}
      />
    </section>
  );
}
