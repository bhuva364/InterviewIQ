"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { InterviewRoom } from "@/components/interview/InterviewRoom";
import { InterviewSetup } from "@/components/interview/InterviewSetup";
import { Sidebar } from "@/components/layout/Sidebar";
import { ResumeAnalysisSection } from "@/components/resume/ResumeAnalysisSection";
import { Card } from "@/components/ui/Card";
import { navigationItems } from "@/lib/navigation";
import {
  InterviewApiError,
  downloadInterviewReport,
  getInterviewReport,
  startInterview,
  submitInterviewAnswer,
} from "@/services/interviews";
import type {
  ActiveInterviewSession,
  InterviewKind,
  InterviewQuestionCount,
} from "@/types/interview";
import type { ResumeAnalysisSession } from "@/types/resume";
import type { SectionId } from "@/types/navigation";

function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export function ApplicationShell() {
  const [activeSection, setActiveSection] = useState<SectionId>("dashboard");
  const [visitedSections, setVisitedSections] = useState<SectionId[]>(["dashboard"]);
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysisSession | null>(null);
  const [interviewSession, setInterviewSession] = useState<ActiveInterviewSession | null>(null);
  const [hasStartedInterview, setHasStartedInterview] = useState(false);
  const [isStartingInterview, setIsStartingInterview] = useState(false);
  const [startInterviewError, setStartInterviewError] = useState<string | null>(null);
  const [isSubmittingAnswer, setIsSubmittingAnswer] = useState(false);
  const [answerError, setAnswerError] = useState<string | null>(null);
  const [answerNotice, setAnswerNotice] = useState<string | null>(null);
  const [isLoadingReport, setIsLoadingReport] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [isDownloadingReport, setIsDownloadingReport] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const startRequestRef = useRef(false);
  const answerRequestRef = useRef(false);
  const pendingAnswerRef = useRef<{
    interviewId: string;
    answer: string;
    idempotencyKey: string;
  } | null>(null);
  const reportRequestRef = useRef(false);
  const downloadRequestRef = useRef(false);
  const activeItem = navigationItems.find((item) => item.id === activeSection);

  function navigate(section: SectionId) {
    setActiveSection(section);
    setVisitedSections((visited) =>
      visited.includes(section) ? visited : [...visited, section],
    );
    setMobileOpen(false);
  }

  async function handleStartInterview(kind: InterviewKind, count: InterviewQuestionCount) {
    const resumeId = resumeAnalysis?.response.resume_id;
    if (startRequestRef.current) return;
    if (!resumeId) {
      setStartInterviewError("Analyze a resume and select a target role before starting.");
      return;
    }

    startRequestRef.current = true;
    setIsStartingInterview(true);
    setStartInterviewError(null);
    try {
      const progress = await startInterview({ resume_id: resumeId, kind, count });
      if (progress.complete || !progress.question) {
        throw new Error("The API did not return an initial interview question.");
      }
      setInterviewSession({
        role: resumeAnalysis.role,
        kind,
        count,
        progress,
        answerDraft: "",
        lastEvaluation: null,
        report: null,
      });
      pendingAnswerRef.current = null;
      setHasStartedInterview(true);
      setAnswerError(null);
      setAnswerNotice(null);
      setReportError(null);
      setDownloadError(null);
    } catch (error) {
      setStartInterviewError(
        getErrorMessage(error, "The interview could not be started. Please try again."),
      );
    } finally {
      startRequestRef.current = false;
      setIsStartingInterview(false);
    }
  }

  function handleAnswerDraftChange(answerDraft: string) {
    setInterviewSession((current) => (current ? { ...current, answerDraft } : current));
    setAnswerError(null);
    setAnswerNotice(null);
  }

  async function handleSubmitAnswer() {
    const currentSession = interviewSession;
    if (
      !currentSession ||
      currentSession.progress.complete ||
      !currentSession.answerDraft.trim() ||
      answerRequestRef.current
    ) {
      return;
    }

    const interviewId = currentSession.progress.interview_id;
    const answer = currentSession.answerDraft.trim();
    let pendingAnswer = pendingAnswerRef.current;
    if (
      pendingAnswer?.interviewId === interviewId &&
      pendingAnswer.answer !== answer
    ) {
      setAnswerError(
        "Retry the previous answer unchanged to confirm it was received before submitting another response.",
      );
      return;
    }

    answerRequestRef.current = true;
    setIsSubmittingAnswer(true);
    setAnswerError(null);
    setAnswerNotice(null);

    try {
      if (!pendingAnswer || pendingAnswer.interviewId !== interviewId) {
        pendingAnswer = {
          interviewId,
          answer,
          idempotencyKey: crypto.randomUUID(),
        };
        pendingAnswerRef.current = pendingAnswer;
      }
      const response = await submitInterviewAnswer(
        interviewId,
        answer,
        pendingAnswer.idempotencyKey,
      );
      pendingAnswerRef.current = null;
      const { scored, evaluation, ...progress } = response;
      const promptChanged = progress.message !== currentSession.progress.message;

      setInterviewSession((current) => {
        if (!current || current.progress.interview_id !== interviewId) return current;
        return {
          ...current,
          progress,
          answerDraft: scored || promptChanged ? "" : current.answerDraft,
          lastEvaluation:
            scored && evaluation && currentSession.progress.question
              ? { question: currentSession.progress.question, evaluation }
              : null,
        };
      });

      if (!scored) {
        setAnswerNotice(
          promptChanged
            ? "The interviewer provided an updated prompt. Respond to it to continue."
            : "This answer was not scored. Review the current prompt and try again.",
        );
      }
    } catch (error) {
      if (error instanceof InterviewApiError && error.status === 422) {
        pendingAnswerRef.current = null;
      }
      setAnswerError(
        getErrorMessage(error, "The answer could not be evaluated. Please try again."),
      );
    } finally {
      answerRequestRef.current = false;
      setIsSubmittingAnswer(false);
    }
  }

  async function handleLoadReport() {
    const currentSession = interviewSession;
    if (
      !currentSession?.progress.complete ||
      currentSession.report ||
      reportRequestRef.current
    ) {
      return;
    }

    reportRequestRef.current = true;
    setIsLoadingReport(true);
    setReportError(null);
    const interviewId = currentSession.progress.interview_id;

    try {
      const report = await getInterviewReport(interviewId);
      setInterviewSession((current) =>
        current?.progress.interview_id === interviewId ? { ...current, report } : current,
      );
    } catch (error) {
      setReportError(
        getErrorMessage(error, "The report is not available yet. Please try again."),
      );
    } finally {
      reportRequestRef.current = false;
      setIsLoadingReport(false);
    }
  }

  async function handleDownloadReport() {
    const currentSession = interviewSession;
    if (
      !currentSession?.report ||
      !currentSession.progress.complete ||
      downloadRequestRef.current
    ) {
      return;
    }

    downloadRequestRef.current = true;
    setIsDownloadingReport(true);
    setDownloadError(null);
    try {
      const blob = await downloadInterviewReport(currentSession.progress.interview_id);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "InterviewIQ_Report.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
    } catch (error) {
      setDownloadError(
        getErrorMessage(error, "The PDF report could not be downloaded. Please try again."),
      );
    } finally {
      downloadRequestRef.current = false;
      setIsDownloadingReport(false);
    }
  }

  function handleStartAnotherInterview() {
    pendingAnswerRef.current = null;
    setInterviewSession(null);
    setStartInterviewError(null);
    setAnswerError(null);
    setAnswerNotice(null);
    setReportError(null);
    setDownloadError(null);
  }

  return (
    <div className="min-h-screen">
      <Sidebar
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavigate={navigate}
      />

      <main className="min-h-screen lg:pl-[272px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-line/80 bg-canvas/85 px-4 backdrop-blur-xl sm:px-7 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open navigation menu"
              className="grid size-9 place-items-center rounded-lg border border-line text-slate-300 transition-colors hover:bg-white/[0.05] lg:hidden"
              onClick={() => setMobileOpen(true)}
              type="button"
            >
              <Menu aria-hidden="true" size={18} />
            </button>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-600">
                InterviewIQ
              </p>
              <p className="mt-0.5 text-sm font-medium text-slate-200">
                {activeItem?.label ?? "Dashboard"}
              </p>
            </div>
          </div>
          <Link
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-slate-400 transition-colors hover:text-white sm:px-3"
            href="/"
          >
            <span className="hidden sm:inline">InterviewIQ home</span>
            <span className="sm:hidden">Home</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </header>

        <div className="px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-10">
          <AnimatePresence mode="wait">
            {activeSection === "dashboard" ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                key="dashboard"
                exit={{ opacity: 0, y: -4 }}
                initial={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.2 }}
              >
                <DashboardOverview
                  hasExplored={visitedSections.length > 1}
                  hasResumeAnalyzed={resumeAnalysis !== null}
                  hasStartedInterview={hasStartedInterview}
                  resumeAnalysisRole={resumeAnalysis?.role ?? null}
                  onNavigate={navigate}
                />
              </motion.div>
            ) : activeSection === "resume" ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                key="resume"
                exit={{ opacity: 0, y: -4 }}
                initial={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.2 }}
              >
                <ResumeAnalysisSection
                  analysis={resumeAnalysis}
                  onAnalysisComplete={(analysis) => setResumeAnalysis(analysis)}
                />
              </motion.div>
            ) : activeSection === "new-interview" ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                key="new-interview"
                exit={{ opacity: 0, y: -4 }}
                initial={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.2 }}
              >
                {interviewSession ? (
                  <InterviewRoom
                    answerError={answerError}
                    answerNotice={answerNotice}
                    downloadError={downloadError}
                    isDownloadingReport={isDownloadingReport}
                    isLoadingReport={isLoadingReport}
                    isSubmittingAnswer={isSubmittingAnswer}
                    onAnswerDraftChange={handleAnswerDraftChange}
                    onDownloadPdf={handleDownloadReport}
                    onLoadReport={handleLoadReport}
                    onStartAnother={handleStartAnotherInterview}
                    onSubmitAnswer={handleSubmitAnswer}
                    reportError={reportError}
                    session={interviewSession}
                  />
                ) : (
                  <InterviewSetup
                    analysis={resumeAnalysis}
                    error={startInterviewError}
                    isStarting={isStartingInterview}
                    onNavigateToResume={() => navigate("resume")}
                    onStart={handleStartInterview}
                  />
                )}
              </motion.div>
            ) : (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto w-full max-w-6xl"
                key={activeSection}
                exit={{ opacity: 0, y: -4 }}
                initial={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/90">
                    Workspace
                  </p>
                  <h1 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white">
                    {activeItem?.label}
                  </h1>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                    {activeItem?.description}
                  </p>
                </div>
                <Card className="grid min-h-64 place-items-center p-8 text-center">
                  <div className="max-w-md">
                    <p className="text-sm font-medium text-slate-200">
                      This workspace is taking shape.
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      The {activeItem?.label.toLowerCase()} workflow will be added in a future phase.
                    </p>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
