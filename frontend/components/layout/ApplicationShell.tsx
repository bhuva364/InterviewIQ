"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useState } from "react";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card } from "@/components/ui/Card";
import { navigationItems } from "@/lib/navigation";
import type { SectionId } from "@/types/navigation";

export function ApplicationShell() {
  const [activeSection, setActiveSection] = useState<SectionId>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeItem = navigationItems.find((item) => item.id === activeSection);

  function navigate(section: SectionId) {
    setActiveSection(section);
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
          <div className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 sm:flex">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            <span className="text-[11px] text-slate-400">Your workspace</span>
          </div>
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
                <DashboardOverview onNavigate={navigate} />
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
                      This space is ready for a future phase.
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      For now, this is a placeholder for the {activeItem?.label.toLowerCase()} experience.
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
