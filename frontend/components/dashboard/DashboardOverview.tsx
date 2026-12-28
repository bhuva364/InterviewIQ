import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  FileText,
  MessagesSquare,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { GettingStarted } from "@/components/dashboard/GettingStarted";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { SectionId } from "@/types/navigation";

interface DashboardOverviewProps {
  hasExplored: boolean;
  hasResumeAnalyzed: boolean;
  resumeAnalysisRole: string | null;
  onNavigate: (section: SectionId) => void;
}

const shortcuts: {
  title: string;
  description: string;
  icon: LucideIcon;
  destination?: SectionId;
  unavailable?: string;
}[] = [
  {
    title: "Resume Analysis",
    description: "Open the space for reviewing your resume against a role.",
    icon: FileText,
    destination: "resume",
  },
  {
    title: "New Interview",
    description: "Explore the workspace for a role-focused practice session.",
    icon: ClipboardList,
    destination: "new-interview",
  },
  {
    title: "Interview Preparation",
    description: "Get ready for a focused interview conversation.",
    icon: MessagesSquare,
    destination: "new-interview",
  },
  {
    title: "Performance Reports",
    description: "Reports become available after an interview can be completed in the app.",
    icon: BarChart3,
    unavailable: "Unavailable in this phase",
  },
];

export function DashboardOverview({
  hasExplored,
  hasResumeAnalyzed,
  resumeAnalysisRole,
  onNavigate,
}: DashboardOverviewProps) {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <motion.section
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-line bg-surface/90 p-6 shadow-panel sm:p-9 lg:p-11"
        initial={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.3 }}
      >
        <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-accent/[0.07] blur-3xl" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.07] px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#bac4ff]">
            <Sparkles aria-hidden="true" size={13} />
            Your focused interview preparation space
          </span>
          <h1 className="mt-6 max-w-xl text-3xl font-semibold leading-[1.14] tracking-[-0.045em] text-white sm:text-[42px]">
            Welcome to InterviewIQ.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:text-[15px]">
            Review your resume, prepare for a role, and build confidence through focused interview practice.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button onClick={() => onNavigate("new-interview")}>
              Start New Interview
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
            <Button onClick={() => onNavigate("resume")} variant="secondary">
              Resume Analysis
              <ArrowUpRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </div>
      </motion.section>

      {hasResumeAnalyzed && resumeAnalysisRole && (
        <Card className="mt-4 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300">
              <CheckCircle2 aria-hidden="true" size={17} />
            </span>
            <div>
              <p className="text-sm font-medium text-slate-100">Resume analysis complete</p>
              <p className="mt-1 text-xs text-muted">Target role: {resumeAnalysisRole}</p>
            </div>
          </div>
          <Button
            className="w-fit"
            onClick={() => onNavigate("resume")}
            variant="secondary"
          >
            View results
            <ArrowUpRight aria-hidden="true" size={15} />
          </Button>
        </Card>
      )}

      <div className="mb-4 mt-9 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/90">
            Your workspace
          </p>
          <h2 className="mt-2 text-lg font-semibold tracking-[-0.025em] text-slate-100">
            Quick access
          </h2>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {shortcuts.map((shortcut, index) => {
          const Icon = shortcut.icon;

          return (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 8 }}
              key={shortcut.title}
              transition={{ delay: index * 0.04, duration: 0.25 }}
            >
              <Card className="flex h-full flex-col p-5 transition-colors hover:border-slate-600">
                <span className="grid size-9 place-items-center rounded-xl border border-line bg-elevated text-accent">
                  <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-slate-100">{shortcut.title}</h3>
                <p className="mt-2 flex-1 text-xs leading-5 text-muted">{shortcut.description}</p>
                {shortcut.unavailable ? (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
                    <span className="size-1.5 rounded-full bg-slate-600" />
                    {shortcut.unavailable}
                  </span>
                ) : (
                  <Button
                    className="mt-3 -ml-3 w-fit px-3 text-xs"
                    onClick={() => shortcut.destination && onNavigate(shortcut.destination)}
                    variant="ghost"
                  >
                    Open section
                    <ArrowRight aria-hidden="true" size={14} />
                  </Button>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.section
        animate={{ opacity: 1, y: 0 }}
        className="mt-8"
        initial={{ opacity: 0, y: 8 }}
        transition={{ delay: 0.08, duration: 0.3 }}
      >
        <GettingStarted
          hasExplored={hasExplored}
          hasResumeAnalyzed={hasResumeAnalyzed}
          onNavigate={onNavigate}
        />
      </motion.section>
    </div>
  );
}
