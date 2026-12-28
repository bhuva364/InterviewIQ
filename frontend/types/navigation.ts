export type SectionId =
  | "dashboard"
  | "resume"
  | "setup"
  | "interview"
  | "report";

export interface NavigationItem {
  id: SectionId;
  label: string;
  description: string;
}
