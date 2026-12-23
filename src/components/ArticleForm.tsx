import { useState } from "react";
import { Link } from "react-router-dom";
import { Save, Send } from "lucide-react";
import { ARTICLE_LIMITS, fieldControlClassName } from "../constants/article";
import type {
  ArticlePayload,
  ArticleStatus,
  ArticleValidationErrors,
} from "../types/article";
import { ErrorAlert } from "./ErrorAlert";
import { FormField } from "./FormField";

export interface ArticleFormValues {
  title: string;
  content: string;
  category: string;
}

interface ArticleFormProps {
  initialValues?: ArticleFormValues;
  onSubmit: (payload: ArticlePayload) => Promise<void>;
  isSubmitting: boolean;
  submittingStatus?: ArticleStatus | null;
  errorMessage?: string | null;
  fieldErrors?: ArticleValidationErrors;
  cancelTo?: string;
}

export function ArticleForm({
  initialValues = { title: "", content: "", category: "" },
  onSubmit,
  isSubmitting,
  submittingStatus = null,
  errorMessage = null,
  fieldErrors = {},
  cancelTo = "/",
}: ArticleFormProps) {
  const [title, setTitle] = useState(initialValues.title);
  const [category, setCategory] = useState(initialValues.category);
  const [content, setContent] = useState(initialValues.content);

  async function handleAction(status: "publish" | "draft") {
    if (isSubmitting) {
      return;
    }
    await onSubmit({
      title,
      content,
      category,
      status,
    });
  }

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void handleAction("publish");
      }}
      className="rounded-lg border border-border bg-surface p-5 sm:p-8"
    >
      <div className="space-y-6">
        {errorMessage && !hasFieldErrors && <ErrorAlert message={errorMessage} />}

        <FormField
          id="article-title"
          label="Title"
          count={title.trim().length}
          min={ARTICLE_LIMITS.TITLE_MIN}
          max={ARTICLE_LIMITS.TITLE_MAX}
          error={fieldErrors.title}
        >
          <input
            id="article-title"
            name="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.title)}
            aria-describedby={fieldErrors.title ? "article-title-error" : undefined}
            placeholder="Enter a clear, descriptive headline (minimum 20 characters)"
            className={fieldControlClassName(Boolean(fieldErrors.title))}
          />
        </FormField>

        <FormField
          id="article-category"
          label="Category"
          count={category.trim().length}
          min={ARTICLE_LIMITS.CATEGORY_MIN}
          max={ARTICLE_LIMITS.CATEGORY_MAX}
          error={fieldErrors.category}
        >
          <input
            id="article-category"
            name="category"
            type="text"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.category)}
            aria-describedby={
              fieldErrors.category ? "article-category-error" : undefined
            }
            placeholder="e.g. Engineering, Product, Design"
            className={fieldControlClassName(Boolean(fieldErrors.category))}
          />
        </FormField>

        <FormField
          id="article-content"
          label="Content"
          count={content.trim().length}
          min={ARTICLE_LIMITS.CONTENT_MIN}
          error={fieldErrors.content}
        >
          <textarea
            id="article-content"
            name="content"
            rows={12}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.content)}
            aria-describedby={
              fieldErrors.content ? "article-content-error" : undefined
            }
            placeholder="Write the full article body (minimum 200 characters)..."
            className={`${fieldControlClassName(Boolean(fieldErrors.content))} resize-y py-3 leading-relaxed`}
          />
        </FormField>

        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to={cancelTo}
            className="inline-flex min-h-9 items-center justify-center rounded-md px-3 text-sm font-medium text-ink-secondary no-underline transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
          >
            Cancel
          </Link>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => void handleAction("draft")}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-55"
            >
              <Save className="size-4" aria-hidden="true" />
              <span>
                {isSubmitting && submittingStatus === "draft"
                  ? "Saving Draft..."
                  : "Draft"}
              </span>
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2 text-sm font-medium text-surface transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-55"
            >
              <Send className="size-4" aria-hidden="true" />
              <span>
                {isSubmitting && submittingStatus === "publish"
                  ? "Publishing..."
                  : "Publish"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
