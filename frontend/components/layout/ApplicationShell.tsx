"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { Sidebar } from "@/components/layout/Sidebar";
import { ResumeAnalysisSection } from "@/components/resume/ResumeAnalysisSection";
import { Card } from "@/components/ui/Card";
import { navigationItems } from "@/lib/navigation";
import type { ResumeAnalysisSession } from "@/types/resume";
import type { SectionId } from "@/types/navigation";

export function ApplicationShell() {
  const [activeSection, setActiveSection] = useState<SectionId>("dashboard");
  const [visitedSections, setVisitedSections] = useState<SectionId[]>(["dashboard"]);
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysisSession | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeItem = navigationItems.find((item) => item.id === activeSection);

  function navigate(section: SectionId) {
    setActiveSection(section);
    setVisitedSections((visited) =>
      visited.includes(section) ? visited : [...visited, section],
    );
    setMobileOpen(false);
  }

  return (
    <div className="min-h-screen">
      <Sidebar
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavigate={navigate}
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
              <p className="mt-0.5 text-sm font-medium text-slate-200">
                {activeItem?.label ?? "Dashboard"}
              </p>
            </div>
          </div>
          <Link
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-slate-400 transition-colors hover:text-white sm:px-3"
            href="/"
          >
            <span className="hidden sm:inline">InterviewIQ home</span>
            <span className="sm:hidden">Home</span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </header>

        <div className="px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-10">
          <AnimatePresence mode="wait">
            {activeSection === "dashboard" ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                key="dashboard"
                exit={{ opacity: 0, y: -4 }}
                initial={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.2 }}
              >
                <DashboardOverview
                  hasExplored={visitedSections.length > 1}
                  hasResumeAnalyzed={resumeAnalysis !== null}
                  resumeAnalysisRole={resumeAnalysis?.role ?? null}
                  onNavigate={navigate}
                />
              </motion.div>
            ) : activeSection === "resume" ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                key="resume"
                exit={{ opacity: 0, y: -4 }}
                initial={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.2 }}
              >
                <ResumeAnalysisSection
                  analysis={resumeAnalysis}
                  onAnalysisComplete={(analysis) => setResumeAnalysis(analysis)}
                />
              </motion.div>
            ) : (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto w-full max-w-6xl"
                key={activeSection}
                exit={{ opacity: 0, y: -4 }}
                initial={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/90">
                    Workspace
                  </p>
                  <h1 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white">
                    {activeItem?.label}
                  </h1>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                    {activeItem?.description}
                  </p>
                </div>
                <Card className="grid min-h-64 place-items-center p-8 text-center">
                  <div className="max-w-md">
                    <p className="text-sm font-medium text-slate-200">
                      This workspace is taking shape.
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      The {activeItem?.label.toLowerCase()} workflow will be added in a future phase.
                    </p>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
