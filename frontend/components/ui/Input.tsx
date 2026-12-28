import type { InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}

export function Input({ label, hint, id, className = "", ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div className="grid gap-2">
      {label && inputId && (
        <label className="text-sm font-medium text-slate-200" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        className={`min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-accent/70 focus:outline-none ${className}`}
        id={inputId}
        {...props}
      />
      {hint && <p className="text-xs leading-5 text-muted">{hint}</p>}
    </div>
  );
}
