import {
  ArrowUpRight,
  BrainCircuit,
  ClipboardList,
  FileText,
  LayoutDashboard,
  MessagesSquare,
} from "lucide-react";
import { Card } from "@/components/ui/Card";

const previewNavigation = [
  { label: "Dashboard", Icon: LayoutDashboard, active: true },
  { label: "Resume analysis", Icon: FileText, active: false },
  { label: "New interview", Icon: ClipboardList, active: false },
];

export function DashboardPreview() {
  return (
    <Card
      aria-label="Preview of the InterviewIQ dashboard"
      className="relative overflow-hidden border-slate-700/80 bg-[#0b0f18] shadow-[0_30px_90px_rgba(0,0,0,0.5)]"
    >
      <div className="flex h-12 items-center justify-between border-b border-line/80 px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-slate-700" />
          <span className="size-2 rounded-full bg-slate-700" />
          <span className="size-2 rounded-full bg-slate-700" />
        </div>
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
          <BrainCircuit aria-hidden="true" className="text-accent" size={14} />
          InterviewIQ workspace
        </div>
        <span className="w-8" aria-hidden="true" />
      </div>

      <div className="grid min-h-[360px] sm:grid-cols-[142px_1fr]">
        <aside className="hidden border-r border-line/80 px-3 py-5 sm:block">
          <p className="px-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-600">
            Workspace
          </p>
          <div className="mt-3 grid gap-1">
            {previewNavigation.map(({ label, Icon, active }) => (
              <div
                className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[10px] ${
                  active ? "bg-accent/[0.12] text-[#c2caff]" : "text-slate-500"
                }`}
                key={label}
              >
                <Icon aria-hidden="true" size={13} />
                {label}
              </div>
            ))}
          </div>
        </aside>

        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-accent">
                Your workspace
              </p>
              <h2 className="mt-2 text-sm font-semibold tracking-[-0.02em] text-slate-100 sm:text-base">
                A clearer path to interview prep
              </h2>
              <p className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-[11px]">
                Choose where you would like to begin.
              </p>
            </div>
            <span className="hidden size-8 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-accent sm:grid">
              <BrainCircuit aria-hidden="true" size={15} />
            </span>
          </div>

          <div className="mt-5 grid gap-2.5">
            <div className="rounded-xl border border-line bg-surface p-3.5">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg border border-line bg-elevated text-accent">
                  <FileText aria-hidden="true" size={15} />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-slate-200">Resume skill analysis</p>
                  <p className="mt-0.5 text-[9px] text-slate-500">Connect your experience to a role</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="ml-auto text-slate-600" size={13} />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-surface p-3.5">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg border border-line bg-elevated text-accent">
                  <MessagesSquare aria-hidden="true" size={15} />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-slate-200">Role-based practice</p>
                  <p className="mt-0.5 text-[9px] text-slate-500">Prepare for a focused conversation</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="ml-auto text-slate-600" size={13} />
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2.5 text-[10px] text-slate-500">
            <ClipboardList aria-hidden="true" className="shrink-0 text-slate-600" size={13} />
            Your next step is yours to choose
          </div>
        </div>
      </div>
    </Card>
  );
}
