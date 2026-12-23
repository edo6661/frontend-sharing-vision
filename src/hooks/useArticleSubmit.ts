import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isArticleApiError } from "../services/articleApi";
import type {
  ArticlePayload,
  ArticleStatus,
  ArticleValidationErrors,
} from "../types/article";

export function useArticleSubmit(
  submitFn: (payload: ArticlePayload) => Promise<void>,
  fallbackErrorMessage: string,
) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittingStatus, setSubmittingStatus] =
    useState<ArticleStatus | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ArticleValidationErrors>({});

  const submit = useCallback(
    async (payload: ArticlePayload) => {
      setIsSubmitting(true);
      setSubmittingStatus(payload.status);
      setErrorMessage(null);
      setFieldErrors({});

      try {
        await submitFn(payload);
        navigate(payload.status === "draft" ? "/?status=draft" : "/");
      } catch (error) {
        if (isArticleApiError(error)) {
          setErrorMessage(error.message);
          setFieldErrors(error.fieldErrors);
        } else {
          setErrorMessage(fallbackErrorMessage);
        }
      } finally {
        setIsSubmitting(false);
        setSubmittingStatus(null);
      }
    },
    [fallbackErrorMessage, navigate, submitFn],
  );

  return {
    submit,
    isSubmitting,
    submittingStatus,
    errorMessage,
    fieldErrors,
  };
}
