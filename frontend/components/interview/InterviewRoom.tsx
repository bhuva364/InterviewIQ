"use client";

import { motion } from "framer-motion";
import { ArrowRight, LoaderCircle, FileCheck2 } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";
import { Notification } from "@/components/ui/Notification";
import { Progress } from "@/components/ui/Progress";
import { Textarea } from "@/components/ui/Textarea";
import type { ActiveInterviewSession } from "@/types/interview";
import { InterviewReport } from "@/components/interview/InterviewReport";

interface InterviewRoomProps {
  session: ActiveInterviewSession;
  isSubmittingAnswer: boolean;
  answerError: string | null;
  answerNotice: string | null;
  isLoadingReport: boolean;
  reportError: string | null;
  isDownloadingReport: boolean;
  downloadError: string | null;
  onAnswerDraftChange: (answer: string) => void;
  onSubmitAnswer: () => void;
  onLoadReport: () => void;
  onDownloadPdf: () => void;
  onStartAnother: () => void;
}

export function InterviewRoom({
  session,
  isSubmittingAnswer,
  answerError,
  answerNotice,
  isLoadingReport,
  reportError,
  isDownloadingReport,
  downloadError,
  onAnswerDraftChange,
  onSubmitAnswer,
  onLoadReport,
  onDownloadPdf,
  onStartAnother,
}: InterviewRoomProps) {
  const { progress } = session;
  const currentQuestion = progress.question;
  const followUpPrefix = "[FOLLOW_UP] ";
  const hintPrefix = "[HINT] ";
  const isFollowUpPrompt = progress.message.startsWith(followUpPrefix);
  const isHintPrompt = progress.message.startsWith(hintPrefix);
  const interviewerPrompt = isFollowUpPrompt
    ? progress.message.slice(followUpPrefix.length)
    : isHintPrompt
      ? progress.message.slice(hintPrefix.length)
      : progress.message;

  if (session.report) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <InterviewReport
          downloadError={downloadError}
          isDownloading={isDownloadingReport}
          onDownloadPdf={onDownloadPdf}
          onStartAnother={onStartAnother}
          session={session}
        />
      </div>
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session.answerDraft.trim() || isSubmittingAnswer) return;
    onSubmitAnswer();
  }

  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto w-full max-w-5xl"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
    >
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/90">
          Live interview
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white">
          {session.role}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {session.kind} interview · {progress.total} questions
        </p>
      </div>

      <Card className="mb-5 p-5 sm:px-6">
        <Progress
          label={`${progress.completed} of ${progress.total} main questions completed`}
          value={progress.total > 0 ? (progress.completed / progress.total) * 100 : 0}
        />
      </Card>

      {session.lastEvaluation && (
        <Card className="mb-5" title="Last completed question evaluation">
          <div className="grid gap-4 px-5 py-5 sm:px-6">
            <div>
              <p className="text-xs font-medium text-muted">
                {session.lastEvaluation.question.topic}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                {session.lastEvaluation.evaluation.feedback}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                <span className="font-medium text-slate-300">Improvement:</span>{" "}
                {session.lastEvaluation.evaluation.improvement}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ["Accuracy", session.lastEvaluation.evaluation.accuracy],
                  ["Depth", session.lastEvaluation.evaluation.depth],
                  ["Clarity", session.lastEvaluation.evaluation.clarity],
                ] as const
              ).map(([label, value]) => (
                <div
                  className="rounded-xl border border-line bg-canvas/60 px-3 py-2"
                  key={label}
                >
                  <p className="text-[10px] text-muted">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-100">{value}/5</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {answerNotice && (
        <Notification className="mb-5" title="Interviewer response" tone="info">
          {answerNotice}
        </Notification>
      )}
      {answerError && (
        <Notification className="mb-5" title="Answer submission failed" tone="error">
          {answerError}
        </Notification>
      )}

      {progress.complete ? (
        <Card
          description="The interview is complete. Request the report when you are ready."
          title="Interview completed"
        >
          <div className="grid gap-4 p-5 sm:p-6">
            <p className="text-sm leading-6 text-slate-300">{progress.message}</p>
            {reportError && (
              <Notification title="Report unavailable" tone="error">
                {reportError}
              </Notification>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <Button disabled={isLoadingReport} onClick={onLoadReport}>
                <FileCheck2 aria-hidden="true" size={16} />
                {isLoadingReport ? "Loading report…" : "View performance report"}
              </Button>
              {isLoadingReport && <Loading label="Loading the completed report…" />}
            </div>
          </div>
        </Card>
      ) : currentQuestion ? (
        <div className="grid gap-5">
          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center gap-2 border-b border-line/80 px-5 py-4 sm:px-6">
              <span className="rounded-full border border-accent/20 bg-accent/[0.08] px-2.5 py-1 text-[10px] font-medium capitalize text-[#c2caff]">
                {currentQuestion.difficulty}
              </span>
              <span className="text-xs text-muted">{currentQuestion.topic}</span>
              <span className="ml-auto text-xs text-muted">
                Question {Math.min(progress.completed + 1, progress.total)} of {progress.total}
              </span>
            </div>
            <div className="grid gap-4 p-5 sm:p-6">
              <div className="rounded-xl border border-line bg-canvas/55 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Original question
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {currentQuestion.question}
                </p>
              </div>
              <div
                className={`rounded-xl border p-4 ${
                  isFollowUpPrompt
                    ? "border-accent/25 bg-accent/[0.06]"
                    : isHintPrompt
                      ? "border-amber-400/20 bg-amber-400/[0.04]"
                      : "border-line bg-canvas/55"
                }`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent/90">
                  {isFollowUpPrompt
                    ? "Interviewer follow-up · same question"
                    : isHintPrompt
                      ? "Interviewer hint · same question"
                      : "Interviewer prompt"}
                </p>
                <p className="mt-2 text-base leading-7 text-slate-100">{interviewerPrompt}</p>
                {(isFollowUpPrompt || isHintPrompt) && (
                  <p className="mt-2 text-xs leading-5 text-muted">
                    This continues the original question above; it does not start a new question.
                  </p>
                )}
              </div>
            </div>
          </Card>

          <Card
            description="Your response is sent to the backend for evaluation. Maximum 3,000 characters."
            title="Your answer"
          >
            <form className="grid gap-4 p-5 sm:p-6" onSubmit={handleSubmit}>
              <Textarea
                aria-describedby="interview-answer-help"
                disabled={isSubmittingAnswer}
                id="interview-answer"
                label="Your interview answer"
                maxLength={3000}
                onChange={(event) => onAnswerDraftChange(event.currentTarget.value)}
                placeholder="Structure your answer clearly and include relevant examples."
                required
                value={session.answerDraft}
              />
              <p className="text-xs text-muted" id="interview-answer-help">
                {session.answerDraft.length}/3000 characters
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  disabled={isSubmittingAnswer || !session.answerDraft.trim()}
                  type="submit"
                >
                  {isSubmittingAnswer ? (
                    <>
                      <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />
                      Evaluating answer…
                    </>
                  ) : (
                    <>
                      Submit answer
                      <ArrowRight aria-hidden="true" size={16} />
                    </>
                  )}
                </Button>
                {isSubmittingAnswer && <Loading label="Waiting for interviewer feedback…" />}
              </div>
            </form>
          </Card>
        </div>
      ) : (
        <Notification title="Question unavailable" tone="error">
          The interview API did not return a current question. Your session has been preserved.
        </Notification>
      )}
    </motion.section>
  );
}
