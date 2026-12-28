import Link from "next/link";
import type { LinkProps } from "next/link";
import type { ReactNode } from "react";

export interface ButtonLinkProps {
  href: LinkProps["href"];
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

const variants = {
  primary:
    "border border-accent-strong bg-accent-strong text-white shadow-[0_6px_20px_rgba(115,136,255,0.2)] hover:bg-[#8294ff]",
  secondary:
    "border border-line bg-elevated text-slate-200 hover:border-slate-600 hover:bg-[#1a2131]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors duration-200 ${variants[variant]} ${className}`}
      href={href}
    >
      {children}
    </Link>
  );
}
