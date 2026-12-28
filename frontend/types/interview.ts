export const INTERVIEW_KINDS = [
  "Technical",
  "HR",
  "Project-based",
  "Mixed",
] as const;

export type InterviewKind = (typeof INTERVIEW_KINDS)[number];

export const INTERVIEW_COUNTS = [5, 10, 15] as const;

export type InterviewQuestionCount = (typeof INTERVIEW_COUNTS)[number];

export type InterviewDifficulty = "easy" | "medium" | "hard";

export type InterviewAction = "next" | "follow_up" | "hint";

export interface StartInterviewRequest {
  resume_id: string;
  kind: InterviewKind;
  count: InterviewQuestionCount;
}

export interface InterviewQuestion {
  topic: string;
  difficulty: InterviewDifficulty;
  question: string;
}

export interface InterviewProgress {
  interview_id: string;
  complete: boolean;
  completed: number;
  total: number;
  question: InterviewQuestion | null;
  message: string;
}

export interface InterviewEvaluation {
  off_topic: boolean;
  accuracy: 1 | 2 | 3 | 4 | 5;
  depth: 1 | 2 | 3 | 4 | 5;
  clarity: 1 | 2 | 3 | 4 | 5;
  feedback: string;
  improvement: string;
  action: InterviewAction;
}

export interface SubmitAnswerResponse extends InterviewProgress {
  scored: boolean;
  evaluation: InterviewEvaluation | null;
}

export interface InterviewFinalReport {
  summary: string;
  strengths: string[];
  weak_topics: string[];
  study_plan: string[];
}

export interface InterviewReportAnswer {
  question: InterviewQuestion;
  evaluation: InterviewEvaluation;
}

export interface InterviewReportResponse {
  average_score: number;
  report: InterviewFinalReport;
  answers: InterviewReportAnswer[];
}

export interface InterviewTurnEvaluation {
  question: InterviewQuestion;
  evaluation: InterviewEvaluation;
}

export interface ActiveInterviewSession {
  role: string;
  kind: InterviewKind;
  count: InterviewQuestionCount;
  progress: InterviewProgress;
  answerDraft: string;
  lastEvaluation: InterviewTurnEvaluation | null;
  report: InterviewReportResponse | null;
}
