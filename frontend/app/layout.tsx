import type { Metadata } from "next";
import type { ReactNode } from "react";
import { WorkspaceProvider } from "@/components/providers/WorkspaceProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "InterviewIQ — Practice Smart. Interview Better.",
  description:
    "A focused workspace for preparing with confidence. Practice Smart. Interview Better. Get Hired.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body>
        <WorkspaceProvider>{children}</WorkspaceProvider>
      </body>
    </html>
  );
}
