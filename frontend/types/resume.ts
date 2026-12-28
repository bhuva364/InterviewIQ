export const MAX_RESUME_FILE_BYTES = 5 * 1024 * 1024;
export const MAX_JOB_ROLE_LENGTH = 60;

export interface SkillCheck {
  skill: string;
  found: boolean;
  evidence: string;
}

export interface ResumeAnalysisResponse {
  resume_id: string;
  skills: SkillCheck[];
  strengths: string[];
  improvements: string[];
}

export interface ResumeAnalysisSession {
  role: string;
  response: ResumeAnalysisResponse;
}
