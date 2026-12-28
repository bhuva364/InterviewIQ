"use client";

import { motion } from "framer-motion";
import { Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Notification } from "@/components/ui/Notification";
import type { ActiveInterviewSession } from "@/types/interview";

interface InterviewReportProps {
  session: ActiveInterviewSession;
  isDownloading: boolean;
  downloadError: string | null;
  onDownloadPdf: () => void;
  onStartAnother: () => void;
}

function ReportList({ items, emptyMessage }: { items: string[]; emptyMessage: string }) {
  if (items.length === 0) {
    return <p className="px-5 py-5 text-sm text-muted sm:px-6">{emptyMessage}</p>;
  }

  return (
    <ul className="grid gap-3 px-5 py-5 sm:px-6">
      {items.map((item, index) => (
        <li className="text-sm leading-6 text-slate-300" key={`${item}-${index}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function InterviewReport({
  session,
  isDownloading,
  downloadError,
  onDownloadPdf,
  onStartAnother,
}: InterviewReportProps) {
  const report = session.report;
  if (!report) return null;

  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      aria-labelledby="interview-report-title"
      className="mt-8 space-y-4"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            Interview complete
          </p>
          <h2
            className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white"
            id="interview-report-title"
          >
            Performance report
          </h2>
          <p className="mt-2 text-sm text-muted">
            {session.role} · {session.kind}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            disabled={isDownloading}
            onClick={onDownloadPdf}
            size="sm"
            variant="secondary"
          >
            <Download aria-hidden="true" size={15} />
            {isDownloading ? "Preparing PDF…" : "Download PDF"}
          </Button>
          <Button onClick={onStartAnother} size="sm" variant="ghost">
            <RotateCcw aria-hidden="true" size={15} />
            New interview
          </Button>
        </div>
      </div>

      {downloadError && (
        <Notification title="PDF download failed" tone="error">
          {downloadError}
        </Notification>
      )}

      <div className="grid gap-4 sm:grid-cols-[0.7fr_1.3fr]">
        <Card className="p-5 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">Average score</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
            {report.average_score}
            <span className="ml-1 text-base font-normal text-muted">/ 5</span>
          </p>
          <p className="mt-2 text-xs text-muted">
            Based on {report.answers.length} evaluated answers.
          </p>
        </Card>
        <Card title="Overall assessment">
          <p className="px-5 py-5 text-sm leading-6 text-slate-300">{report.report.summary}</p>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card title="Strengths">
          <ReportList
            emptyMessage="No strengths were returned."
            items={report.report.strengths}
          />
        </Card>
        <Card title="Topics to improve">
          <ReportList
            emptyMessage="No improvement topics were returned."
            items={report.report.weak_topics}
          />
        </Card>
        <Card title="Recommended study plan">
          <ReportList
            emptyMessage="No study plan items were returned."
            items={report.report.study_plan}
          />
        </Card>
      </div>

      <Card
        description="Question-level feedback returned by the interview report endpoint."
        title="Answer review"
      >
        <ol className="divide-y divide-line/70 px-5 sm:px-6">
          {report.answers.map(({ question, evaluation }, index) => (
            <li className="grid gap-3 py-5" key={`${question.topic}-${index}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">
                  Question {index + 1}
                </span>
                <span className="rounded-full border border-line px-2 py-0.5 text-[10px] capitalize text-muted">
                  {question.difficulty}
                </span>
                <span className="text-xs text-accent">{question.topic}</span>
              </div>
              <p className="text-sm leading-6 text-slate-200">{question.question}</p>
              <div className="grid gap-2 sm:grid-cols-3">
                <p className="text-xs text-muted">Accuracy: {evaluation.accuracy}/5</p>
                <p className="text-xs text-muted">Depth: {evaluation.depth}/5</p>
                <p className="text-xs text-muted">Clarity: {evaluation.clarity}/5</p>
              </div>
              <p className="text-sm leading-6 text-slate-300">{evaluation.feedback}</p>
              <p className="text-sm leading-6 text-muted">
                <span className="font-medium text-slate-300">Improvement:</span>{" "}
                {evaluation.improvement}
              </p>
            </li>
          ))}
        </ol>
      </Card>
    </motion.section>
  );
}
