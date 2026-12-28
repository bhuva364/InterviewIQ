import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  title?: string;
  description?: string;
}

export function Card({
  children,
  title,
  description,
  className = "",
  ...props
}: CardProps) {
  return (
    <section
      className={`rounded-2xl border border-line/90 bg-surface/90 shadow-panel ${className}`}
      {...props}
    >
      {(title || description) && (
        <div className="border-b border-line/80 px-5 py-4 sm:px-6">
          {title && <h2 className="text-sm font-semibold text-slate-100">{title}</h2>}
          {description && <p className="mt-1 text-sm leading-6 text-muted">{description}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
