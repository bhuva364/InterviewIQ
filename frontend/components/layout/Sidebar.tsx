"use client";

import { BrainCircuit, X } from "lucide-react";
import Link from "next/link";
import { navigationIcons, navigationItems } from "@/lib/navigation";
import type { SectionId } from "@/types/navigation";

export interface SidebarProps {
  activeSection: SectionId;
  mobileOpen: boolean;
  onNavigate: (section: SectionId) => void;
  onClose: () => void;
}

export function Sidebar({
  activeSection,
  mobileOpen,
  onNavigate,
  onClose,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation menu"
          className="fixed inset-0 z-30 bg-black/65 backdrop-blur-[2px] lg:hidden"
          onClick={onClose}
          type="button"
        />
      )}
      <aside
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col border-r border-line bg-[#0b0f18] transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-line/80 px-5">
          <button
            aria-label="InterviewIQ dashboard"
            className="flex items-center gap-3 rounded-lg"
            onClick={() => onNavigate("dashboard")}
            type="button"
          >
            <span className="grid size-9 place-items-center rounded-xl border border-accent/20 bg-accent/[0.12] text-accent">
              <BrainCircuit aria-hidden="true" size={19} />
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.03em] text-slate-100">
              Interview<span className="text-accent">IQ</span>
            </span>
          </button>
          <button
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-slate-400 hover:bg-white/[0.06] hover:text-white lg:hidden"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <div className="px-3 pt-7">
          <p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
            Workspace
          </p>
          <nav aria-label="Workspace sections" className="grid gap-1">
            {navigationItems.map((item) => {
              const Icon = navigationIcons[item.id];
              const isActive = item.id === activeSection;
              const isDisabled = item.disabled ?? false;
              const itemClasses = `group flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-[13px] transition-colors ${
                isActive
                  ? "bg-accent/[0.12] font-medium text-[#c2caff]"
                  : isDisabled
                    ? "cursor-not-allowed text-slate-600"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
              }`;
              const content = (
                <>
                  <Icon
                    aria-hidden="true"
                    className={
                      isActive
                        ? "text-accent"
                        : isDisabled
                          ? "text-slate-700"
                          : "text-slate-500 group-hover:text-slate-300"
                    }
                    size={17}
                    strokeWidth={1.8}
                  />
                  {item.label}
                  {isActive && <span className="ml-auto size-1.5 rounded-full bg-accent" />}
                  {isDisabled && (
                    <span className="ml-auto text-[9px] uppercase tracking-wide text-slate-600">
                      Soon
                    </span>
                  )}
                </>
              );

              if (item.href && !isDisabled) {
                return (
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={itemClasses}
                    href={item.href}
                    key={item.id}
                    onClick={onClose}
                    title={item.description}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  aria-current={isActive ? "page" : undefined}
                  aria-disabled={isDisabled || undefined}
                  className={itemClasses}
                  disabled={isDisabled}
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  type="button"
                  title={item.description}
                >
                  {content}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-line/80 px-5 py-5">
          <p className="text-xs font-medium text-slate-400">Practice Smart. Interview Better.</p>
          <p className="mt-1 text-[11px] leading-5 text-slate-600">Your focused interview preparation space.</p>
        </div>
      </aside>
    </>
  );
}
