import { LoaderCircle } from "lucide-react";

export interface LoadingProps {
  label?: string;
  className?: string;
}

export function Loading({ label = "Loading", className = "" }: LoadingProps) {
  return (
    <div
      aria-label={label}
      className={`inline-flex items-center gap-2 text-sm text-muted ${className}`}
      role="status"
    >
      <LoaderCircle aria-hidden="true" className="animate-spin text-accent" size={17} />
      <span>{label}</span>
    </div>
  );
}
