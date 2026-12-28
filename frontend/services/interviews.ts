import {
  apiEndpoint,
  apiTimeoutError,
  fetchInterviewIQApi,
  isApiTimeoutError,
} from "@/services/api";
import type {
  InterviewEvaluation,
  InterviewFinalReport,
  InterviewProgress,
  InterviewQuestion,
  InterviewReportAnswer,
  InterviewReportResponse,
  StartInterviewRequest,
  SubmitAnswerResponse,
} from "@/types/interview";

export class InterviewApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "InterviewApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isQuestion(value: unknown): value is InterviewQuestion {
  return (
    isRecord(value) &&
    typeof value.topic === "string" &&
    (value.difficulty === "easy" ||
      value.difficulty === "medium" ||
      value.difficulty === "hard") &&
    typeof value.question === "string"
  );
}

function isProgress(value: unknown): value is InterviewProgress {
  return (
    isRecord(value) &&
    typeof value.interview_id === "string" &&
    typeof value.complete === "boolean" &&
    Number.isInteger(value.completed) &&
    Number.isInteger(value.total) &&
    typeof value.message === "string" &&
    (value.complete ? value.question === null : isQuestion(value.question))
  );
}

function isEvaluation(value: unknown): value is InterviewEvaluation {
  return (
    isRecord(value) &&
    typeof value.off_topic === "boolean" &&
    Number.isInteger(value.accuracy) &&
    typeof value.accuracy === "number" &&
    value.accuracy >= 1 &&
    value.accuracy <= 5 &&
    Number.isInteger(value.depth) &&
    typeof value.depth === "number" &&
    value.depth >= 1 &&
    value.depth <= 5 &&
    Number.isInteger(value.clarity) &&
    typeof value.clarity === "number" &&
    value.clarity >= 1 &&
    value.clarity <= 5 &&
    typeof value.feedback === "string" &&
    typeof value.improvement === "string" &&
    (value.action === "next" || value.action === "follow_up" || value.action === "hint")
  );
}

function isSubmitAnswerResponse(value: unknown): value is SubmitAnswerResponse {
  return (
    isProgress(value) &&
    isRecord(value) &&
    typeof value.scored === "boolean" &&
    (value.scored ? isEvaluation(value.evaluation) : value.evaluation === null)
  );
}

function isFinalReport(value: unknown): value is InterviewFinalReport {
  return (
    isRecord(value) &&
    typeof value.summary === "string" &&
    Array.isArray(value.strengths) &&
    value.strengths.every((item) => typeof item === "string") &&
    Array.isArray(value.weak_topics) &&
    value.weak_topics.every((item) => typeof item === "string") &&
    Array.isArray(value.study_plan) &&
    value.study_plan.every((item) => typeof item === "string")
  );
}

function isReportAnswer(value: unknown): value is InterviewReportAnswer {
  return (
    isRecord(value) &&
    isQuestion(value.question) &&
    isEvaluation(value.evaluation)
  );
}

function isReport(value: unknown): value is InterviewReportResponse {
  return (
    isRecord(value) &&
    typeof value.average_score === "number" &&
    Number.isFinite(value.average_score) &&
    isFinalReport(value.report) &&
    Array.isArray(value.answers) &&
    value.answers.every(isReportAnswer)
  );
}

function responseDetail(value: unknown): string | undefined {
  if (isRecord(value) && typeof value.detail === "string") {
    return value.detail;
  }
  return undefined;
}

async function throwApiError(response: Response, action: string): Promise<never> {
  const responseText = await response.text();
  let payload: unknown;
  if (responseText.trim()) {
    try {
      payload = JSON.parse(responseText);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
    }
  }
  throw new InterviewApiError(
    responseDetail(payload) ?? `${action} failed (HTTP ${response.status}).`,
    response.status,
  );
}

async function readJson(response: Response, action: string): Promise<unknown> {
  if (!response.ok) {
    return throwApiError(response, action);
  }

  const responseText = await response.text();
  let payload: unknown;

  if (responseText.trim()) {
    try {
      payload = JSON.parse(responseText);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      throw new Error("The InterviewIQ API returned invalid JSON.");
    }
  }

  return payload;
}

async function request(
  endpoint: string,
  init: RequestInit,
  action: string,
): Promise<unknown> {
  let response: Response;
  try {
    response = await fetchInterviewIQApi(endpoint, init);
  } catch (error) {
    if (isApiTimeoutError(error)) {
      throw apiTimeoutError(action);
    }
    if (error instanceof TypeError) {
      throw new Error(
        `Could not connect to the InterviewIQ API at ${endpoint}. Confirm that the backend is running and NEXT_PUBLIC_API_URL is correct.`,
        { cause: error },
      );
    }
    throw error;
  }
  try {
    return await readJson(response, action);
  } catch (error) {
    if (isApiTimeoutError(error)) {
      throw apiTimeoutError(action);
    }
    throw error;
  }
}

export async function startInterview(
  body: StartInterviewRequest,
): Promise<InterviewProgress> {
  const endpoint = apiEndpoint("/interviews");
  const payload = await request(
    endpoint,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
    "Starting the interview",
  );

  if (!isProgress(payload)) {
    throw new Error("The API returned an invalid interview-start response.");
  }
  return payload;
}

export async function submitInterviewAnswer(
  interviewId: string,
  answer: string,
  idempotencyKey: string,
): Promise<SubmitAnswerResponse> {
  const endpoint = apiEndpoint(`/interviews/${encodeURIComponent(interviewId)}/answers`);
  const payload = await request(
    endpoint,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({ answer }),
    },
    "Submitting your answer",
  );

  if (!isSubmitAnswerResponse(payload)) {
    throw new Error("The API returned an invalid answer-evaluation response.");
  }
  return payload;
}

export async function getInterviewReport(
  interviewId: string,
): Promise<InterviewReportResponse> {
  const endpoint = apiEndpoint(`/interviews/${encodeURIComponent(interviewId)}/report`);
  const payload = await request(endpoint, { method: "GET" }, "Loading the interview report");

  if (!isReport(payload)) {
    throw new Error("The API returned an invalid interview-report response.");
  }
  return payload;
}

export async function downloadInterviewReport(interviewId: string): Promise<Blob> {
  const endpoint = apiEndpoint(`/interviews/${encodeURIComponent(interviewId)}/report.pdf`);
  let response: Response;
  try {
    response = await fetchInterviewIQApi(endpoint, { method: "GET" });
  } catch (error) {
    if (isApiTimeoutError(error)) {
      throw apiTimeoutError("Downloading the PDF report");
    }
    if (error instanceof TypeError) {
      throw new Error(
        `Could not connect to the InterviewIQ API at ${endpoint}. Confirm that the backend is running and NEXT_PUBLIC_API_URL is correct.`,
        { cause: error },
      );
    }
    throw error;
  }

  if (!response.ok) {
    return throwApiError(response, "Downloading the PDF report");
  }

  if (!response.headers.get("content-type")?.toLowerCase().includes("application/pdf")) {
    throw new Error("The InterviewIQ API did not return a PDF report.");
  }

  try {
    return await response.blob();
  } catch (error) {
    if (isApiTimeoutError(error)) {
      throw apiTimeoutError("Downloading the PDF report");
    }
    throw error;
  }
}
