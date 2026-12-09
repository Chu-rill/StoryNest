import React, { forwardRef, useId } from "react";
import { AlertCircle } from "lucide-react";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  fullWidth?: boolean;
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    { label, error, hint, fullWidth = false, className = "", id, ...props },
    ref,
  ) => {
    const autoId = useId();
    const fieldId = id ?? autoId;
    const describedBy = error
      ? `${fieldId}-error`
      : hint
        ? `${fieldId}-hint`
        : undefined;

    return (
      <div className={`mb-5 ${fullWidth ? "w-full" : ""}`}>
        {label && (
          <label
            htmlFor={fieldId}
            className="mb-1.5 block font-label text-label text-ink-2"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`field min-h-[120px] resize-y ${error ? "border-danger focus:border-danger focus:ring-danger/30" : ""} ${className}`}
          {...props}
        />
        {error ? (
          <p
            id={`${fieldId}-error`}
            className="mt-1.5 flex items-start gap-1.5 text-sm text-danger"
          >
            <AlertCircle
              size={15}
              className="mt-0.5 flex-shrink-0"
              aria-hidden="true"
            />
            {error}
          </p>
        ) : hint ? (
          <p id={`${fieldId}-hint`} className="mt-1.5 text-sm text-ink-3">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

TextArea.displayName = "TextArea";

export default TextArea;
