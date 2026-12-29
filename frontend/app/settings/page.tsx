import type { Metadata } from "next";
import { SettingsShell } from "@/components/settings/SettingsShell";

export const metadata: Metadata = {
  title: "Settings — InterviewIQ",
  description:
    "Manage InterviewIQ preferences, review session details, and understand how resume and interview data are handled.",
};

export default function SettingsPage() {
  return <SettingsShell />;
}
