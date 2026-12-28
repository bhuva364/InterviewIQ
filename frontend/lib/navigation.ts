import {
  BarChart3,
  ClipboardList,
  FileText,
  LayoutDashboard,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import type { NavigationItem, SectionId } from "@/types/navigation";

export const navigationItems: NavigationItem[] = [
  { id: "dashboard", label: "Dashboard", description: "Your preparation workspace" },
  { id: "resume", label: "Resume analysis", description: "Review your resume against a role" },
  { id: "setup", label: "Interview setup", description: "Choose an interview format" },
  { id: "interview", label: "Interview room", description: "Practice in a focused space" },
  { id: "report", label: "Performance report", description: "Review feedback from a session" },
];

export const navigationIcons: Record<SectionId, LucideIcon> = {
  dashboard: LayoutDashboard,
  resume: FileText,
  setup: ClipboardList,
  interview: MessagesSquare,
  report: BarChart3,
};
