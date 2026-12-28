import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import type { SectionId } from "@/types/navigation";

interface GettingStartedProps {
  hasExplored: boolean;
  hasResumeAnalyzed: boolean;
  hasStartedInterview: boolean;
  onNavigate: (section: SectionId) => void;
}

interface ChecklistStep {
  number: string;
  title: string;
  description: string;
  action: string;
  destination: SectionId;
}

const steps: ChecklistStep[] = [
  {
    number: "01",
    title: "Explore InterviewIQ",
    description: "Visit a workspace section to see where your preparation can begin.",
    action: "Explore the workspace",
    destination: "resume",
  },
  {
    number: "02",
    title: "Upload and analyze your resume",
    description: "Upload a PDF or DOCX resume for an API-backed skill analysis.",
    action: "Open Resume Analysis",
    destination: "resume",
  },
  {
    number: "03",
    title: "Select an interview role",
    description: "The target role selected in Resume Analysis is used to set up your interview.",
    action: "Select a role",
    destination: "resume",
  },
  {
    number: "04",
    title: "Start your first mock interview",
    description: "Start a role-based mock interview and receive feedback on your answers.",
    action: "Open New Interview",
    destination: "new-interview",
  },
];

export function GettingStarted({
  hasExplored,
  hasResumeAnalyzed,
  hasStartedInterview,
  onNavigate,
}: GettingStartedProps) {
  const completedCount =
    Number(hasExplored) +
    Number(hasResumeAnalyzed) * 2 +
    Number(hasStartedInterview);

  return (
    <Card
      description="Your progress reflects this dashboard session only."
      title="Getting started"
    >
      <div className="px-5 pt-4 sm:px-6">
        <Progress
          className="mb-4"
          label={`${completedCount} of ${steps.length} steps completed in this session`}
          value={(completedCount / steps.length) * 100}
        />
      </div>
      <ol className="divide-y divide-line/70 px-5 pb-2 sm:px-6">
        {steps.map((step, index) => {
          const isComplete =
            (step.number === "01" && hasExplored) ||
            (step.number === "02" && hasResumeAnalyzed) ||
            (step.number === "03" && hasResumeAnalyzed) ||
            (step.number === "04" && hasStartedInterview);
          const isAvailable = step.number !== "04" || hasResumeAnalyzed;
          const status = isComplete
            ? "Completed"
            : isAvailable
              ? "Ready to start"
              : "Analyze a resume first";
          let action = step.action;
          let destination = step.destination;
          if (step.number === "03" && hasResumeAnalyzed) {
            action = "Open New Interview";
            destination = "new-interview";
          } else if (step.number === "04" && !hasResumeAnalyzed) {
            action = "Open Resume Analysis";
            destination = "resume";
          }

          return (
            <motion.li
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:gap-4"
              initial={{ opacity: 0, y: 7 }}
              key={step.number}
              transition={{ delay: index * 0.04, duration: 0.25 }}
            >
              <span
                aria-hidden="true"
                className={`grid size-9 shrink-0 place-items-center rounded-full border ${
                  isComplete
                    ? "border-emerald-400/25 bg-emerald-400/[0.08] text-emerald-300"
                    : "border-line bg-elevated text-slate-500"
                }`}
              >
                {isComplete ? (
                  <CheckCircle2 aria-hidden="true" size={17} />
                ) : (
                  <span className="font-mono text-[10px]">{step.number}</span>
                )}
              </span>
              <span className="grid min-w-0 flex-1 gap-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-sm font-medium text-slate-200">{step.title}</span>
                  <span
                    className={`text-[10px] ${
                      isComplete ? "text-emerald-300" : "text-slate-500"
                    }`}
                  >
                    {status}
                  </span>
                </span>
                <span className="text-xs leading-5 text-muted">{step.description}</span>
              </span>
              <span className="sm:shrink-0">
                <Button
                  className="px-0 text-xs"
                  onClick={() => onNavigate(destination)}
                  variant="ghost"
                >
                  {action}
                  <ArrowRight aria-hidden="true" size={14} />
                </Button>
              </span>
            </motion.li>
          );
        })}
      </ol>
    </Card>
  );
}
