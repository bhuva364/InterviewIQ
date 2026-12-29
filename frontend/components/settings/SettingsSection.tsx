"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Database,
  FileText,
  Lock,
  Moon,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useWorkspace } from "@/components/providers/WorkspaceProvider";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Notification } from "@/components/ui/Notification";
import { DEFAULT_PREFERENCES } from "@/lib/preferences";
import {
  INTERVIEW_COUNTS,
  INTERVIEW_KINDS,
  type InterviewKind,
  type InterviewQuestionCount,
} from "@/types/interview";

interface FeedbackState {
  tone: "success" | "error";
  title: string;
  message: string;
}

interface SettingsSectionProps {
  onOpenResume: () => void;
  onOpenDashboard: () => void;
}

export function SettingsSection({
  onOpenResume,
  onOpenDashboard,
}: SettingsSectionProps) {
  const {
    resumeAnalysis,
    interviewSession,
    preferences,
    updatePreferences,
    resetPreferences,
  } = useWorkspace();

  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const isDefaultPreferences =
    preferences.defaultInterviewKind === DEFAULT_PREFERENCES.defaultInterviewKind &&
    preferences.defaultInterviewCount === DEFAULT_PREFERENCES.defaultInterviewCount &&
    preferences.reducedMotion === DEFAULT_PREFERENCES.reducedMotion;

  const interviewStatusLabel = interviewSession
    ? interviewSession.progress.complete
      ? `Completed (${interviewSession.progress.completed} of ${interviewSession.progress.total} questions)`
      : `In progress (${interviewSession.progress.completed} of ${interviewSession.progress.total} answered)`
    : "No active interview";

  function handlePreferenceUpdate(
    patch: Partial<typeof preferences>,
    successMessage: string,
  ) {
    const saved = updatePreferences(patch);
    if (saved) {
      setFeedback({
        tone: "success",
        title: "Preference saved",
        message: successMessage,
      });
    } else {
      setFeedback({
        tone: "error",
        title: "Could not save preference",
        message: "Browser storage is unavailable. Changes may not persist after reload.",
      });
    }
  }

  function handleReset() {
    const cleared = resetPreferences();
    if (cleared) {
      setFeedback({
        tone: "success",
        title: "Preferences reset",
        message: "Default interview type, question count, and motion settings were restored.",
      });
    } else {
      setFeedback({
        tone: "error",
        title: "Could not reset preferences",
        message: "Browser storage is unavailable right now.",
      });
    }
  }

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto w-full max-w-4xl"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
    >
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/90">
            Workspace
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">
            Settings
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Review your current session details, manage supported preferences, and see how
            InterviewIQ handles your resume and interview data.
          </p>
        </div>
        <Link
          className="inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border border-line bg-elevated px-3 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-[#1a2131]"
          href="/dashboard"
          onClick={onOpenDashboard}
        >
          <ArrowLeft aria-hidden="true" size={14} />
          Back to Dashboard
        </Link>
      </div>

      {feedback && (
        <Notification className="mb-5" title={feedback.title} tone={feedback.tone}>
          {feedback.message}
        </Notification>
      )}

      <div className="grid gap-5">
        <Card
          description="Session information currently available in this workspace. InterviewIQ does not use accounts or authentication."
          title="Profile"
        >
          <div className="grid gap-5 p-5 sm:p-6">
            <div className="flex flex-col gap-4 rounded-xl border border-line bg-canvas/60 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                  <UserRound aria-hidden="true" size={18} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-100">Guest workspace session</p>
                  <p className="mt-0.5 text-xs text-muted">
                    No sign-in required. No personal name, email, or account profile is stored.
                  </p>
                </div>
              </div>
              {!resumeAnalysis && (
                <Button onClick={onOpenResume} size="sm" variant="secondary">
                  Select target role
                  <ArrowRight aria-hidden="true" size={14} />
                </Button>
              )}
            </div>

            <dl className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-line/80 bg-elevated/50 p-4">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                  Target role
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-100">
                  {resumeAnalysis ? resumeAnalysis.role : "Not selected yet"}
                </dd>
              </div>
              <div className="rounded-xl border border-line/80 bg-elevated/50 p-4">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                  Resume analysis
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-100">
                  {resumeAnalysis ? "Completed in this session" : "Not run yet"}
                </dd>
              </div>
              <div className="rounded-xl border border-line/80 bg-elevated/50 p-4">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                  Interview session
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-100">
                  {interviewStatusLabel}
                </dd>
              </div>
            </dl>
          </div>
        </Card>

        <Card
          description="Visual and motion options supported by the current frontend architecture."
          title="Appearance"
        >
          <div className="divide-y divide-line/80 px-5 sm:px-6">
            <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-elevated text-accent">
                  <Moon aria-hidden="true" size={16} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-100">Color theme</p>
                  <p className="mt-1 max-w-md text-xs leading-5 text-muted">
                    InterviewIQ currently uses a dark theme only. Light/dark switching is not
                    enabled because workspace, resume, and interview components use fixed dark
                    palette styles.
                  </p>
                </div>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-accent/25 bg-accent/[0.1] px-3 py-1 text-xs font-medium text-[#c2caff]">
                <Check aria-hidden="true" size={13} />
                Dark
              </span>
            </div>

            <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-elevated text-accent">
                  <SlidersHorizontal aria-hidden="true" size={16} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-100">Interface animations</p>
                  <p className="mt-1 max-w-md text-xs leading-5 text-muted">
                    Reduce Framer Motion transitions across the dashboard, settings, and
                    interview workspace. Saved in this browser.
                  </p>
                </div>
              </div>
              <div
                aria-label="Interface animations"
                className="inline-flex w-fit shrink-0 rounded-xl border border-line bg-canvas p-1"
                role="group"
              >
                <button
                  aria-pressed={!preferences.reducedMotion}
                  className={`min-h-9 rounded-lg px-3 text-xs font-medium transition-colors ${
                    !preferences.reducedMotion
                      ? "bg-accent/[0.16] text-[#c2caff]"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  onClick={() =>
                    handlePreferenceUpdate(
                      { reducedMotion: false },
                      "Interface animations now follow your system setting.",
                    )
                  }
                  type="button"
                >
                  System default
                </button>
                <button
                  aria-pressed={preferences.reducedMotion}
                  className={`min-h-9 rounded-lg px-3 text-xs font-medium transition-colors ${
                    preferences.reducedMotion
                      ? "bg-accent/[0.16] text-[#c2caff]"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  onClick={() =>
                    handlePreferenceUpdate(
                      { reducedMotion: true },
                      "Reduced motion is enabled across InterviewIQ.",
                    )
                  }
                  type="button"
                >
                  Reduced
                </button>
              </div>
            </div>
          </div>
        </Card>

        <Card
          description="Defaults applied automatically when opening New Interview. You can still change them before starting any session."
          title="Preferences"
        >
          <div className="grid gap-5 p-5 sm:p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <label
                className="grid gap-2 text-sm font-medium text-slate-200"
                htmlFor="default-interview-kind"
              >
                Default interview type
                <select
                  className="min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-slate-100 transition-colors focus:border-accent/70 focus:outline-none"
                  id="default-interview-kind"
                  onChange={(event) => {
                    const selected: InterviewKind | undefined = INTERVIEW_KINDS.find(
                      (item) => item === event.currentTarget.value,
                    );
                    if (selected) {
                      handlePreferenceUpdate(
                        { defaultInterviewKind: selected },
                        `New interviews will default to ${selected}.`,
                      );
                    }
                  }}
                  value={preferences.defaultInterviewKind}
                >
                  {INTERVIEW_KINDS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label
                className="grid gap-2 text-sm font-medium text-slate-200"
                htmlFor="default-interview-count"
              >
                Default question count
                <select
                  className="min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-slate-100 transition-colors focus:border-accent/70 focus:outline-none"
                  id="default-interview-count"
                  onChange={(event) => {
                    const selected: InterviewQuestionCount | undefined = INTERVIEW_COUNTS.find(
                      (item) => String(item) === event.currentTarget.value,
                    );
                    if (selected) {
                      handlePreferenceUpdate(
                        { defaultInterviewCount: selected },
                        `New interviews will default to ${selected} questions.`,
                      );
                    }
                  }}
                  value={preferences.defaultInterviewCount}
                >
                  {INTERVIEW_COUNTS.map((item) => (
                    <option key={item} value={item}>
                      {item} questions
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-col gap-3 border-t border-line/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-muted">
                Saved in this browser&apos;s local storage only. Resume text and interview data
                are never saved to local storage.
              </p>
              <Button
                className="w-fit shrink-0"
                disabled={isDefaultPreferences}
                onClick={handleReset}
                size="sm"
                variant="secondary"
              >
                <RotateCcw aria-hidden="true" size={14} />
                Reset to defaults
              </Button>
            </div>
          </div>
        </Card>

        <Card
          description="How resume files, interview responses, and generated reports are processed based on the current backend implementation."
          title="Privacy & Security"
        >
          <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
            <div className="rounded-xl border border-line/80 bg-canvas/55 p-4">
              <div className="flex items-center gap-2.5 text-slate-100">
                <FileText aria-hidden="true" className="text-accent" size={16} />
                <h3 className="text-sm font-medium">Resume processing</h3>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">
                Uploaded PDF or DOCX files (up to 5 MB) are read in memory for text extraction,
                trimmed to 12,000 characters, and sent to Groq AI (
                <span className="font-mono text-[11px] text-slate-300">openai/gpt-oss-20b</span>
                ) for analysis. The backend does not save uploaded files or resume text to disk;
                it keeps only the generated <span className="font-mono text-[11px] text-slate-300">resume_id</span> mapped to the target role in memory.
              </p>
            </div>

            <div className="rounded-xl border border-line/80 bg-canvas/55 p-4">
              <div className="flex items-center gap-2.5 text-slate-100">
                <ShieldCheck aria-hidden="true" className="text-accent" size={16} />
                <h3 className="text-sm font-medium">Mock interviews &amp; reports</h3>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">
                Interview questions are generated from your selected target role, interview type,
                and question count—not from resume text. Answers and transcripts are sent to Groq
                AI for scoring, hints, and follow-ups. PDF reports are built in memory on download
                and are not stored on disk.
              </p>
            </div>

            <div className="rounded-xl border border-line/80 bg-canvas/55 p-4">
              <div className="flex items-center gap-2.5 text-slate-100">
                <Database aria-hidden="true" className="text-accent" size={16} />
                <h3 className="text-sm font-medium">In-memory storage</h3>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">
                There is no database. Backend resume role mappings and active interview sessions
                live in server memory (<span className="font-mono text-[11px] text-slate-300">RESUMES</span> and{" "}
                <span className="font-mono text-[11px] text-slate-300">SESSIONS</span>) and are
                cleared whenever the backend restarts. Only the Settings preferences above are
                persisted in your browser&apos;s local storage.
              </p>
            </div>

            <div className="rounded-xl border border-line/80 bg-canvas/55 p-4">
              <div className="flex items-center gap-2.5 text-slate-100">
                <Lock aria-hidden="true" className="text-accent" size={16} />
                <h3 className="text-sm font-medium">Access &amp; API boundaries</h3>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">
                The current backend has no user authentication or per-user access isolation. API
                requests are limited to configured CORS origins (
                <span className="font-mono text-[11px] text-slate-300">ALLOWED_ORIGINS</span>
                ). Avoid uploading confidential information you do not want sent to the configured
                AI provider.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
