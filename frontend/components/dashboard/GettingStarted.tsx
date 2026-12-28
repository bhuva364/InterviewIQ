import { ArrowRight, FileText, MessagesSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { SectionId } from "@/types/navigation";

interface GettingStartedProps {
  onNavigate: (section: SectionId) => void;
}

const steps = [
  {
    number: "01",
    title: "Start with your resume",
    description: "Review your experience against the role you want to pursue.",
    icon: FileText,
    action: "Go to resume analysis",
    destination: "resume" as const,
  },
  {
    number: "02",
    title: "Prepare for a conversation",
    description: "Explore a role-focused practice session for the interview ahead.",
    icon: MessagesSquare,
    action: "Go to new interview",
    destination: "new-interview" as const,
  },
];

export function GettingStarted({ onNavigate }: GettingStartedProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {steps.map((step) => {
        const Icon = step.icon;

        return (
          <Card className="group p-5 sm:p-6" key={step.number}>
            <div className="flex items-start justify-between">
              <span className="grid size-10 place-items-center rounded-xl border border-line bg-elevated text-accent">
                <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              </span>
              <span className="font-mono text-xs tracking-wide text-slate-600">{step.number}</span>
            </div>
            <h2 className="mt-6 text-[15px] font-semibold tracking-[-0.02em] text-slate-100">
              {step.title}
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{step.description}</p>
            <Button
              className="mt-5 px-0 text-[13px]"
              onClick={() => onNavigate(step.destination)}
              variant="ghost"
            >
              {step.action}
              <ArrowRight aria-hidden="true" size={15} />
            </Button>
          </Card>
        );
      })}
    </div>
  );
}
