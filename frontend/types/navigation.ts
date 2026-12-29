export type SectionId =
  | "dashboard"
  | "resume"
  | "new-interview"
  | "settings";

export interface NavigationItem {
  id: SectionId;
  label: string;
  description: string;
  href?: string;
  disabled?: boolean;
}
