import {
  ClipboardList,
  FileText,
  LayoutDashboard,
  Settings,
  type LucideIcon,
} from "lucide-react";
import type { NavigationItem, SectionId } from "@/types/navigation";

export const navigationItems: NavigationItem[] = [
  { id: "dashboard", label: "Dashboard", description: "Your preparation workspace" },
  { id: "resume", label: "Resume analysis", description: "Review your resume against a role" },
  {
    id: "new-interview",
    label: "New Interview",
    description: "Prepare a role-focused practice session",
  },
  {
    id: "settings",
    label: "Settings",
    description: "Preferences, appearance, and data privacy",
    href: "/settings",
  },
];

export const navigationIcons: Record<SectionId, LucideIcon> = {
  dashboard: LayoutDashboard,
  resume: FileText,
  "new-interview": ClipboardList,
  settings: Settings,
};
