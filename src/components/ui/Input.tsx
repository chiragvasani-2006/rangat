import { useId, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

const FIELD_CLASSES =
  "rangat-input w-full rounded-xl border border-mist bg-white px-4 text-base text-ink placeholder:text-ink/50 cursor-text transition-[border-color,background-color] duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:border-ink/40 focus-visible:border-ink disabled:cursor-not-allowed disabled:bg-mist/50 disabled:text-ink/50";

export interface InputProps extends ComponentPropsWithoutRef<"input"> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export function Input({
  label,
  hint,
  error,
  id,
  className,
  containerClassName,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      {label ? (
        <label
          htmlFor={fieldId}
          className="text-sm font-semibold text-ink"
        >
          {label}
        </label>
      ) : null}
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          FIELD_CLASSES,
          "min-h-12 py-2.5",
          error && "border-sindoor hover:border-sindoor focus-visible:outline-sindoor",
          className,
        )}
        {...rest}
      />
      {hint && !error ? (
        <p id={hintId} className="text-sm text-ink/70">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-sindoor">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface TextareaProps extends ComponentPropsWithoutRef<"textarea"> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 4,
  className,
  containerClassName,
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", containerClassName)}>
      {label ? (
        <label
          htmlFor={fieldId}
          className="text-sm font-semibold text-ink"
        >
          {label}
        </label>
      ) : null}
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          FIELD_CLASSES,
          "min-h-28 resize-y py-3",
          error && "border-sindoor hover:border-sindoor focus-visible:outline-sindoor",
          className,
        )}
        {...rest}
      />
      {hint && !error ? (
        <p id={hintId} className="text-sm text-ink/70">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-sindoor">
          {error}
        </p>
      ) : null}
    </div>
  );
}
