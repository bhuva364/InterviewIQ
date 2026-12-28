"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  LoaderCircle,
  Upload,
  X,
} from "lucide-react";
import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Loading } from "@/components/ui/Loading";
import { Notification } from "@/components/ui/Notification";
import { ResumeAnalysisResults } from "@/components/resume/ResumeAnalysisResults";
import { analyzeResume } from "@/services/resumeAnalysis";
import {
  MAX_JOB_ROLE_LENGTH,
  MAX_RESUME_FILE_BYTES,
  type ResumeAnalysisSession,
} from "@/types/resume";

interface ResumeAnalysisSectionProps {
  analysis: ResumeAnalysisSession | null;
  onAnalysisComplete: (analysis: ResumeAnalysisSession) => void;
}

const suggestedRoles = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Data Scientist",
  "Python Developer",
  "Software Engineer",
  "Full Stack Developer",
];

function validateFile(file: File): string | null {
  const fileName = file.name.toLowerCase();
  if (!fileName.endsWith(".pdf") && !fileName.endsWith(".docx")) {
    return "Choose a PDF or DOCX file. Other formats are not accepted.";
  }
  if (file.size === 0) {
    return "The selected file is empty. Choose a readable PDF or DOCX resume.";
  }
  if (file.size > MAX_RESUME_FILE_BYTES) {
    return "The backend accepts files up to 5 MB. Choose a smaller resume.";
  }
  return null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ResumeAnalysisSection({
  analysis,
  onAnalysisComplete,
}: ResumeAnalysisSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const requestInFlightRef = useRef(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [roleChoice, setRoleChoice] = useState("");
  const [customRole, setCustomRole] = useState("");
  const [fileError, setFileError] = useState<string | null>(null);
  const [roleError, setRoleError] = useState<string | null>(null);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const role = (roleChoice === "other" ? customRole : roleChoice).trim();

  function chooseFile(file: File | undefined) {
    if (!file || isSubmitting) return;
    const validationError = validateFile(file);
    if (validationError) {
      setFileError(
        selectedFile
          ? `${validationError} Your previous selection is still selected.`
          : validationError,
      );
      setRequestError(null);
      return;
    }

    setSelectedFile(file);
    setFileError(null);
    setRequestError(null);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    chooseFile(event.currentTarget.files?.[0]);
    event.currentTarget.value = "";
  }

  function openFilePicker() {
    if (isSubmitting) return;
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  }

  function removeFile() {
    setSelectedFile(null);
    setFileError(null);
    setRequestError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    chooseFile(event.dataTransfer.files[0]);
  }

  function handleRoleChoice(event: ChangeEvent<HTMLSelectElement>) {
    setRoleChoice(event.currentTarget.value);
    setCustomRole("");
    setRoleError(null);
    setRequestError(null);
  }

  function handleCustomRoleChange(event: ChangeEvent<HTMLInputElement>) {
    setCustomRole(event.currentTarget.value);
    setRoleError(null);
    setRequestError(null);
  }

  function prepareAnotherAnalysis() {
    removeFile();
    setRoleChoice("");
    setCustomRole("");
    setRoleError(null);
    setRequestError(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (requestInFlightRef.current) return;

    const nextFileError =
      fileError ??
      (selectedFile
        ? validateFile(selectedFile)
        : "Choose a PDF or DOCX resume before starting the analysis.");
    const nextRoleError = !role
      ? "Select or enter a target job role."
      : role.length > MAX_JOB_ROLE_LENGTH
        ? `The target role must be ${MAX_JOB_ROLE_LENGTH} characters or fewer.`
        : null;

    setFileError(nextFileError);
    setRoleError(nextRoleError);
    setRequestError(null);
    if (nextFileError || nextRoleError || !selectedFile) return;

    requestInFlightRef.current = true;
    setIsSubmitting(true);
    try {
      const response = await analyzeResume(selectedFile, role);
      onAnalysisComplete({ role, response });
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : "The resume analysis request failed with an unexpected error.",
      );
    } finally {
      requestInFlightRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto w-full max-w-6xl"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
    >
      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/90">
          Workspace
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white">
          Resume Analysis
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Share a resume and a target role to receive evidence-based skill feedback from the
          InterviewIQ API.
        </p>
      </div>

      <Card
        className="scroll-mt-24"
        description="PDF and DOCX files up to 5 MB are supported. Your target role is limited to 60 characters."
        title="Analyze a resume"
      >
        <form
          className="grid gap-6 px-5 pb-5 pt-5 sm:px-7 sm:pb-7"
          id="resume-analysis-form"
          onSubmit={handleSubmit}
          ref={formRef}
        >
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid content-start gap-2">
              <span className="text-sm font-medium text-slate-200" id="resume-upload-label">
                Resume file
              </span>
              <div
                aria-describedby={
                  fileError ? "resume-upload-help resume-file-error" : "resume-upload-help"
                }
                aria-labelledby="resume-upload-label"
                className={`rounded-xl border border-dashed p-4 transition-colors sm:p-5 ${
                  isDragging
                    ? "border-accent bg-accent/[0.07]"
                    : "border-line bg-canvas/60"
                }`}
                onDragEnter={(event) => {
                  event.preventDefault();
                  if (!isSubmitting) setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleDrop}
                role="group"
              >
                <input
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  aria-label="Choose a PDF or DOCX resume"
                  aria-invalid={Boolean(fileError)}
                  aria-describedby={fileError ? "resume-file-error" : "resume-upload-help"}
                  className="sr-only"
                  disabled={isSubmitting}
                  onChange={handleFileChange}
                  ref={fileInputRef}
                  tabIndex={-1}
                  type="file"
                />
                {selectedFile ? (
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                      <FileText aria-hidden="true" size={19} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="break-all text-sm font-medium text-slate-100">
                        {selectedFile.name}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button
                        disabled={isSubmitting}
                        onClick={openFilePicker}
                        size="sm"
                        type="button"
                        variant="secondary"
                      >
                        Replace
                      </Button>
                      <Button
                        aria-label="Remove selected resume"
                        disabled={isSubmitting}
                        onClick={removeFile}
                        size="sm"
                        type="button"
                        variant="ghost"
                      >
                        <X aria-hidden="true" size={15} />
                        Remove
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-4 text-center">
                    <span className="grid size-11 place-items-center rounded-xl border border-line bg-elevated text-accent">
                      <Upload aria-hidden="true" size={19} />
                    </span>
                    <p className="mt-3 text-sm font-medium text-slate-200">
                      Drop your resume here
                    </p>
                    <p className="mt-1 text-xs text-muted">PDF or DOCX, up to 5 MB</p>
                    <Button
                      className="mt-4"
                      disabled={isSubmitting}
                      onClick={openFilePicker}
                      size="sm"
                      type="button"
                      variant="secondary"
                    >
                      Browse files
                    </Button>
                  </div>
                )}
              </div>
              <p className="text-xs leading-5 text-muted" id="resume-upload-help">
                The backend accepts .pdf and .docx files and rejects files larger than 5 MB.
              </p>
              {fileError && (
                <p className="text-sm text-rose-300" id="resume-file-error" role="alert">
                  {fileError}
                </p>
              )}
            </div>

            <div className="grid content-start gap-4">
              <div className="grid gap-2">
                <label className="text-sm font-medium text-slate-200" htmlFor="resume-role">
                  Target job role
                </label>
                <select
                  aria-describedby={roleError ? "resume-role-error" : undefined}
                  aria-invalid={Boolean(roleError)}
                  className="min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm text-slate-100 transition-colors focus:border-accent/70 focus:outline-none"
                  disabled={isSubmitting}
                  id="resume-role"
                  onChange={handleRoleChoice}
                  value={roleChoice}
                >
                  <option value="">Select a role</option>
                  {suggestedRoles.map((suggestedRole) => (
                    <option key={suggestedRole} value={suggestedRole}>
                      {suggestedRole}
                    </option>
                  ))}
                  <option value="other">Other (enter a role)</option>
                </select>
                {roleChoice === "other" && (
                  <Input
                    aria-describedby={roleError ? "resume-role-error" : undefined}
                    aria-invalid={Boolean(roleError)}
                    disabled={isSubmitting}
                    id="custom-resume-role"
                    label="Enter your target role"
                    maxLength={MAX_JOB_ROLE_LENGTH}
                    onChange={handleCustomRoleChange}
                    placeholder="For example, Product Engineer"
                    value={customRole}
                  />
                )}
                {roleError && (
                  <p className="text-sm text-rose-300" id="resume-role-error" role="alert">
                    {roleError}
                  </p>
                )}
                <p className="text-xs leading-5 text-muted">
                  Choose a suggested role or enter your own (up to {MAX_JOB_ROLE_LENGTH} characters).
                </p>
              </div>

              {requestError && (
                <Notification title="Resume analysis failed" tone="error">
                  {requestError}
                </Notification>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Button disabled={isSubmitting} type="submit">
                  {isSubmitting ? (
                    <>
                      <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />
                      Analyzing…
                    </>
                  ) : (
                    <>
                      Analyze resume
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </>
                  )}
                </Button>
                {isSubmitting && <Loading label="Uploading and analyzing resume…" />}
              </div>
            </div>
          </div>
        </form>
      </Card>

      {analysis && (
        <ResumeAnalysisResults
          analysis={analysis}
          onAnalyzeAnother={prepareAnotherAnalysis}
        />
      )}
    </motion.div>
  );
}
