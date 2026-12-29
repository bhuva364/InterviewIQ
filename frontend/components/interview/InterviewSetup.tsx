"use client";

import { motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Play } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";
import { Notification } from "@/components/ui/Notification";
import type { ResumeAnalysisSession } from "@/types/resume";
import {
  INTERVIEW_COUNTS,
  INTERVIEW_KINDS,
  type InterviewKind,
  type InterviewQuestionCount,
} from "@/types/interview";

interface InterviewSetupProps {
  analysis: ResumeAnalysisSession | null;
  defaultKind?: InterviewKind;
  defaultCount?: InterviewQuestionCount;
  isStarting: boolean;
  error: string | null;
  onNavigateToResume: () => void;
  onStart: (kind: InterviewKind, count: InterviewQuestionCount) => void;
}

export function InterviewSetup({
  analysis,
  defaultKind = "Technical",
  defaultCount = 5,
  isStarting,
  error,
  onNavigateToResume,
  onStart,
}: InterviewSetupProps) {
  const [kind, setKind] = useState<InterviewKind>(defaultKind);
  const [count, setCount] = useState<InterviewQuestionCount>(defaultCount);
  const [validationError, setValidationError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);
    if (!analysis?.response.resume_id) {
      setValidationError("Analyze a resume and choose a target role before starting.");
      return;
    }
    onStart(kind, count);
  }

  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto w-full max-w-5xl"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
    >
      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/90">
          Interview workspace
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white">
          Set up a mock interview
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Choose an interview format and length. Questions are generated for your selected role,
          not from your resume content.
        </p>
      </div>

      <Card
        description="The backend starts interviews from the role saved with your resume analysis."
        title="Interview setup"
      >
        <form className="grid gap-6 p-5 sm:p-7" onSubmit={handleSubmit}>
          {analysis ? (
            <div className="flex flex-col gap-4 rounded-xl border border-line bg-canvas/60 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                  <BriefcaseBusiness aria-hidden="true" size={18} />
                </span>
                <div>
                  <p className="text-xs text-muted">Selected job role</p>
                  <p className="mt-1 text-sm font-medium text-slate-100">{analysis.role}</p>
                </div>
              </div>
              <Button
                onClick={onNavigateToResume}
                size="sm"
                type="button"
                variant="secondary"
              >
                Change role
                <ArrowRight aria-hidden="true" size={14} />
              </Button>
            </div>
          ) : (
            <Notification title="Choose a role first" tone="info">
              Select a target job role in Resume Analysis. The backend requires its resume ID to
              start an interview; resume text and analysis results are not sent to question
              generation.
              <Button className="mt-3" onClick={onNavigateToResume} size="sm" type="button">
                Open Resume Analysis
                <ArrowRight aria-hidden="true" size={14} />
              </Button>
            </Notification>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-200" htmlFor="interview-kind">
              Interview type
              <select
                className="min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-slate-100 transition-colors focus:border-accent/70 focus:outline-none"
                disabled={isStarting}
                id="interview-kind"
                onChange={(event) => {
                  const selected = INTERVIEW_KINDS.find(
                    (item) => item === event.currentTarget.value,
                  );
                  if (selected) setKind(selected);
                }}
                value={kind}
              >
                {INTERVIEW_KINDS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-medium text-slate-200" htmlFor="interview-count">
              Question count
              <select
                className="min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-slate-100 transition-colors focus:border-accent/70 focus:outline-none"
                disabled={isStarting}
                id="interview-count"
                onChange={(event) => {
                  const selected = INTERVIEW_COUNTS.find(
                    (item) => String(item) === event.currentTarget.value,
                  );
                  if (selected) setCount(selected);
                }}
                value={count}
              >
                {INTERVIEW_COUNTS.map((item) => (
                  <option key={item} value={item}>
                    {item} questions
                  </option>
                ))}
              </select>
            </label>
          </div>

          {(validationError || error) && (
            <Notification title="Unable to start interview" tone="error">
              {validationError ?? error}
            </Notification>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Button disabled={!analysis || isStarting} type="submit">
              {isStarting ? (
                "Starting interview…"
              ) : (
                <>
                  Start Interview
                  <Play aria-hidden="true" size={15} />
                </>
              )}
            </Button>
            {isStarting && <Loading label="Generating role-based questions…" />}
          </div>
        </form>
      </Card>
    </motion.section>
  );
}
