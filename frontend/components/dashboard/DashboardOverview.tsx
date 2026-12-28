import { ArrowUpRight, Sparkles } from "lucide-react";
import { GettingStarted } from "@/components/dashboard/GettingStarted";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { SectionId } from "@/types/navigation";

interface DashboardOverviewProps {
  onNavigate: (section: SectionId) => void;
}

export function DashboardOverview({ onNavigate }: DashboardOverviewProps) {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <section className="relative overflow-hidden rounded-2xl border border-line bg-surface/90 p-6 shadow-panel sm:p-9 lg:p-11">
        <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-accent/[0.07] blur-3xl" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.07] px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#bac4ff]">
            <Sparkles aria-hidden="true" size={13} />
            Your focused interview preparation space
          </span>
          <h1 className="mt-6 max-w-xl text-3xl font-semibold leading-[1.14] tracking-[-0.045em] text-white sm:text-[42px]">
            Prepare with purpose.
            <br />
            <span className="text-slate-400">Show up ready.</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:text-[15px]">
            Build a thoughtful routine, from understanding your experience to practicing your next interview.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button onClick={() => onNavigate("resume")}>
              Review your resume
              <ArrowUpRight aria-hidden="true" size={16} />
            </Button>
            <Button onClick={() => onNavigate("new-interview")} variant="secondary">
              New interview
            </Button>
          </div>
        </div>
      </section>

      <div className="mb-4 mt-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/90">
            Your workspace
          </p>
          <h2 className="mt-2 text-lg font-semibold tracking-[-0.025em] text-slate-100">
            Choose your next step
          </h2>
        </div>
      </div>

      <GettingStarted onNavigate={onNavigate} />

      <Card className="mt-4 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-medium text-slate-200">Preparation is a process, not a score.</p>
          <p className="mt-1 text-sm leading-6 text-muted">
            Focus on one practical step at a time, from reviewing your experience to practicing your next interview.
          </p>
        </div>
      </Card>
    </div>
  );
}
