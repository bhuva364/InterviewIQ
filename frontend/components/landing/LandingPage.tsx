"use client";

import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Check,
  ClipboardList,
  FileText,
  Menu,
  Settings2,
  Sparkles,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { DashboardPreview } from "@/components/landing/DashboardPreview";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";

const features = [
  {
    icon: FileText,
    title: "Resume Skill Analysis",
    description:
      "See how your resume lines up with a target role, with clear evidence to guide your next steps.",
  },
  {
    icon: ClipboardList,
    title: "Role-Based Interview Questions",
    description:
      "Practice with questions shaped around the role and interview format you choose.",
  },
  {
    icon: Sparkles,
    title: "AI Answer Evaluation",
    description:
      "Get thoughtful feedback on the accuracy, depth, and clarity of each answer.",
  },
  {
    icon: Settings2,
    title: "Adaptive Interview Difficulty",
    description:
      "Move through questions that adjust in difficulty as your practice develops.",
  },
  {
    icon: BarChart3,
    title: "Performance Reports",
    description:
      "Review strengths, improvement areas, and a practical study plan after an interview.",
  },
];

const steps = [
  {
    number: "01",
    title: "Upload Your Resume",
    description: "Start with your resume or paste in your experience.",
  },
  {
    number: "02",
    title: "Analyze Your Skills",
    description: "See how your experience relates to the role you have in mind.",
  },
  {
    number: "03",
    title: "Practice Interviews",
    description: "Work through a focused interview conversation at your pace.",
  },
  {
    number: "04",
    title: "Get Your Performance Report",
    description: "Take away clear feedback and ideas for what to practice next.",
  },
];

const landingNavigation = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
];

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const heroInitial = prefersReducedMotion ? false : { opacity: 0, y: 16 };

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-canvas/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-7 lg:px-10">
          <Link
            aria-label="InterviewIQ home"
            className="flex shrink-0 items-center gap-2.5 rounded-lg"
            href="/"
            onClick={closeMobileMenu}
          >
            <span className="grid size-9 place-items-center rounded-xl border border-accent/20 bg-accent/[0.12] text-accent">
              <BrainCircuit aria-hidden="true" size={19} />
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.03em] text-slate-100">
              Interview<span className="text-accent">IQ</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {landingNavigation.map(({ href, label }) => (
              <a
                className="text-[13px] text-slate-400 transition-colors hover:text-white"
                href={href}
                key={label}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ButtonLink className="min-h-9 rounded-lg px-3 text-xs sm:min-h-10 sm:px-4 sm:text-[13px]" href="/dashboard">
              Start Practicing
              <ArrowRight aria-hidden="true" size={14} />
            </ButtonLink>
            <button
              aria-controls="mobile-landing-navigation"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="grid size-9 place-items-center rounded-lg border border-line text-slate-300 transition-colors hover:bg-white/[0.05] md:hidden"
              onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
              type="button"
            >
              {mobileMenuOpen ? (
                <X aria-hidden="true" size={17} />
              ) : (
                <Menu aria-hidden="true" size={17} />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-line/80 bg-[#0b0f18] px-4 py-3 md:hidden"
            id="mobile-landing-navigation"
          >
            <div className="mx-auto grid max-w-7xl gap-1">
              {landingNavigation.map(({ href, label }) => (
                <a
                  className="rounded-lg px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                  href={href}
                  key={label}
                  onClick={closeMobileMenu}
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <section
        aria-labelledby="hero-title"
        className="relative isolate"
        id="home"
      >
        <div aria-hidden="true" className="landing-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute -right-52 top-10 -z-10 size-[34rem] rounded-full bg-accent/[0.08] blur-[120px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-7 sm:pb-24 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-10 lg:pb-28 lg:pt-24">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={heroInitial}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: "easeOut" }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#bdc6ff] sm:text-[11px]">
              <Sparkles aria-hidden="true" size={13} />
              Practice Smart. Interview Better. Get Hired.
            </p>
            <h1
              className="mt-7 max-w-[650px] text-[clamp(2.6rem,6vw,4.7rem)] font-semibold leading-[1.04] tracking-[-0.06em] text-white"
              id="hero-title"
            >
              Walk into your next interview{" "}
              <span className="text-slate-400">ready.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-slate-400 sm:text-base sm:leading-8">
              Turn preparation into a practice that feels focused, personal, and clear—from your resume
              to the conversation that gets you hired.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink className="px-5" href="/dashboard">
                Start Practicing
                <ArrowRight aria-hidden="true" size={16} />
              </ButtonLink>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                href="#how-it-works"
              >
                See how it works
                <ArrowDown aria-hidden="true" size={15} />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-slate-500 sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <Check aria-hidden="true" className="text-accent" size={13} />
                Resume-aware preparation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check aria-hidden="true" className="text-accent" size={13} />
                Practice at your pace
              </span>
            </div>
          </motion.div>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            transition={{ delay: prefersReducedMotion ? 0 : 0.12, duration: 0.6, ease: "easeOut" }}
          >
            <DashboardPreview />
          </motion.div>
        </div>
      </section>

      <section
        aria-labelledby="features-title"
        className="border-y border-line/70 bg-[#0b0f18]/70"
        id="features"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-7 sm:py-24 lg:px-10">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              Made for the whole journey
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl"
              id="features-title"
            >
              Preparation with purpose.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-[15px]">
              From understanding your experience to learning from each answer, keep your interview
              preparation connected.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                key={title}
                transition={{ delay: prefersReducedMotion ? 0 : index * 0.05, duration: 0.35 }}
                viewport={{ once: true, amount: 0.2 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              >
                <Card className="h-full p-5 transition-colors duration-200 hover:border-slate-600 sm:p-6">
                  <span className="grid size-10 place-items-center rounded-xl border border-accent/15 bg-accent/[0.08] text-accent">
                    <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[15px] font-semibold tracking-[-0.02em] text-slate-100">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="how-title"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-7 sm:py-24 lg:px-10"
        id="how-it-works"
      >
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              How it works
            </p>
            <h2
              className="mt-3 max-w-md text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl"
              id="how-title"
            >
              Four steps to a more confident interview.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-[15px]">
              A straightforward path from your experience to a practice session and actionable
              feedback.
            </p>
            <ButtonLink className="mt-7" href="/dashboard">
              Start Practicing
              <ArrowRight aria-hidden="true" size={15} />
            </ButtonLink>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2">
            {steps.map((step, index) => (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                key={step.number}
                transition={{ delay: prefersReducedMotion ? 0 : index * 0.06, duration: 0.35 }}
                viewport={{ once: true, amount: 0.2 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <Card className="h-full p-5 sm:p-6">
                  <p className="font-mono text-xs tracking-wide text-accent">{step.number}</p>
                  <h3 className="mt-5 text-[15px] font-semibold text-slate-100">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-7 sm:pb-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-accent/20 bg-surface px-6 py-12 text-center shadow-panel sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1/4 -top-32 h-64 rounded-full bg-accent/[0.11] blur-[90px]"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto grid size-11 place-items-center rounded-xl border border-accent/20 bg-accent/[0.1] text-accent">
              <BrainCircuit aria-hidden="true" size={21} />
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">
              Your next opportunity starts with practice.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted sm:text-[15px]">
              Take the first step toward showing up prepared, with InterviewIQ by your side.
            </p>
            <ButtonLink className="mt-7 px-5" href="/dashboard">
              Start Practicing
              <ArrowRight aria-hidden="true" size={16} />
            </ButtonLink>
          </div>
        </div>
      </section>

      <footer className="border-t border-line/80 bg-[#0b0f18]/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10">
          <Link aria-label="InterviewIQ home" className="flex items-center gap-2.5" href="/">
            <span className="grid size-8 place-items-center rounded-lg border border-accent/20 bg-accent/[0.1] text-accent">
              <BrainCircuit aria-hidden="true" size={16} />
            </span>
            <span className="text-sm font-semibold tracking-[-0.03em] text-slate-200">
              Interview<span className="text-accent">IQ</span>
            </span>
          </Link>
          <p className="text-xs text-slate-500">
            Practice Smart. Interview Better. Get Hired.
          </p>
          <a
            className="text-xs text-slate-400 transition-colors hover:text-white"
            href="#home"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
