import type { TextareaHTMLAttributes } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

export function Textarea({ label, hint, id, className = "", ...props }: TextareaProps) {
  const textareaId = id ?? props.name;

  return (
    <div className="grid gap-2">
      {label && textareaId && (
        <label className="text-sm font-medium text-slate-200" htmlFor={textareaId}>
          {label}
        </label>
      )}
      <textarea
        className={`min-h-28 w-full resize-y rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm leading-6 text-slate-100 placeholder:text-slate-600 transition-colors focus:border-accent/70 focus:outline-none ${className}`}
        id={textareaId}
        {...props}
      />
      {hint && <p className="text-xs leading-5 text-muted">{hint}</p>}
    </div>
  );
}
