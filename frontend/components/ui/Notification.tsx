import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

export interface NotificationProps {
  title: string;
  children?: ReactNode;
  tone?: "info" | "success" | "error";
  className?: string;
}

const toneStyles = {
  info: { Icon: Info, classes: "border-sky-400/20 bg-sky-400/[0.06] text-sky-200", role: "status" as const },
  success: { Icon: CheckCircle2, classes: "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-200", role: "status" as const },
  error: { Icon: AlertCircle, classes: "border-rose-400/20 bg-rose-400/[0.06] text-rose-200", role: "alert" as const },
};

export function Notification({
  title,
  children,
  tone = "info",
  className = "",
}: NotificationProps) {
  const { Icon, classes, role } = toneStyles[tone];

  return (
    <div className={`flex gap-3 rounded-xl border p-4 ${classes} ${className}`} role={role}>
      <Icon aria-hidden="true" className="mt-0.5 shrink-0" size={17} />
      <div>
        <p className="text-sm font-medium">{title}</p>
        {children && <div className="mt-1 text-sm leading-6 opacity-80">{children}</div>}
      </div>
    </div>
  );
}
