"use client";

import { ArrowLeft, Menu } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { useWorkspace } from "@/components/providers/WorkspaceProvider";
import { SettingsSection } from "@/components/settings/SettingsSection";
import type { SectionId } from "@/types/navigation";

export function SettingsShell() {
  const router = useRouter();
  const { navigateSection } = useWorkspace();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavigate(section: SectionId) {
    setMobileOpen(false);
    if (section === "settings") return;
    navigateSection(section);
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen">
      <Sidebar
        activeSection="settings"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavigate={handleNavigate}
      />

      <main className="min-h-screen lg:pl-[272px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-line/80 bg-canvas/85 px-4 backdrop-blur-xl sm:px-7 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open navigation menu"
              className="grid size-9 place-items-center rounded-lg border border-line text-slate-300 transition-colors hover:bg-white/[0.05] lg:hidden"
              onClick={() => setMobileOpen(true)}
              type="button"
            >
              <Menu aria-hidden="true" size={18} />
            </button>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-600">
                InterviewIQ
              </p>
              <p className="mt-0.5 text-sm font-medium text-slate-200">Settings</p>
            </div>
          </div>
          <Link
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-slate-400 transition-colors hover:text-white sm:px-3"
            href="/dashboard"
            onClick={() => navigateSection("dashboard")}
          >
            <ArrowLeft aria-hidden="true" size={14} />
            <span className="hidden sm:inline">Back to dashboard</span>
            <span className="sm:hidden">Dashboard</span>
          </Link>
        </header>

        <div className="px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-10">
          <SettingsSection
            onOpenDashboard={() => navigateSection("dashboard")}
            onOpenResume={() => handleNavigate("resume")}
          />
        </div>
      </main>
    </div>
  );
}
