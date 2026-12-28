import type { ResumeAnalysisResponse } from "@/types/resume";

export class ResumeAnalysisApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ResumeAnalysisApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSkillCheck(value: unknown): value is ResumeAnalysisResponse["skills"][number] {
  return (
    isRecord(value) &&
    typeof value.skill === "string" &&
    typeof value.found === "boolean" &&
    typeof value.evidence === "string"
  );
}

function isResumeAnalysisResponse(value: unknown): value is ResumeAnalysisResponse {
  return (
    isRecord(value) &&
    typeof value.resume_id === "string" &&
    Array.isArray(value.skills) &&
    value.skills.every(isSkillCheck) &&
    Array.isArray(value.strengths) &&
    value.strengths.every((item) => typeof item === "string") &&
    Array.isArray(value.improvements) &&
    value.improvements.every((item) => typeof item === "string")
  );
}

function responseDetail(value: unknown): string | undefined {
  if (!isRecord(value)) return undefined;
  if (typeof value.detail === "string") return value.detail;
  if (!Array.isArray(value.detail)) return undefined;

  const messages = value.detail.flatMap((entry) => {
    if (!isRecord(entry) || typeof entry.msg !== "string") return [];
    const location = Array.isArray(entry.loc)
      ? entry.loc.filter((part): part is string => typeof part === "string").slice(1).join(". ")
      : "";
    return [`${location ? `${location}: ` : ""}${entry.msg}`];
  });

  return messages.length > 0 ? messages.join("; ") : undefined;
}

function apiUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured. Set it in frontend/.env.local.");
  }
  return `${baseUrl}/resume/analyze`;
}

export async function analyzeResume(
  file: File,
  role: string,
): Promise<ResumeAnalysisResponse> {
  const endpoint = apiUrl();
  const body = new FormData();
  body.append("role", role);
  body.append("file", file, file.name);

  let response: Response;
  try {
    response = await fetch(endpoint, { method: "POST", body });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Could not connect to the InterviewIQ API at ${endpoint}. Confirm that the backend is running and NEXT_PUBLIC_API_URL is correct.`,
        { cause: error },
      );
    }
    throw error;
  }

  const responseText = await response.text();
  let payload: unknown;
  if (responseText.trim()) {
    try {
      payload = JSON.parse(responseText);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      if (!response.ok) {
        throw new ResumeAnalysisApiError(
          `The API returned an unreadable error response (HTTP ${response.status}).`,
          response.status,
        );
      }
      throw new Error("The API returned an invalid JSON response.");
    }
  }

  if (!response.ok) {
    throw new ResumeAnalysisApiError(
      responseDetail(payload) ?? `Resume analysis failed (HTTP ${response.status}).`,
      response.status,
    );
  }

  if (!isResumeAnalysisResponse(payload)) {
    throw new Error("The API returned a response that does not match the resume analysis schema.");
  }

  return payload;
}
