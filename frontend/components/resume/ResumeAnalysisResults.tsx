import { motion } from "framer-motion";
import { CheckCircle2, CircleHelp, FileSearch, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Notification } from "@/components/ui/Notification";
import type { ResumeAnalysisSession } from "@/types/resume";

interface ResumeAnalysisResultsProps {
  analysis: ResumeAnalysisSession;
  onAnalyzeAnother: () => void;
}

export function ResumeAnalysisResults({
  analysis,
  onAnalyzeAnother,
}: ResumeAnalysisResultsProps) {
  const foundSkills = analysis.response.skills.filter((skill) => skill.found);
  const missingSkills = analysis.response.skills.filter((skill) => !skill.found);

  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      aria-labelledby="resume-results-title"
      className="mt-8 space-y-4"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            Analysis complete
          </p>
          <h2
            className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white"
            id="resume-results-title"
          >
            Resume Analysis Results
          </h2>
          <p className="mt-2 text-sm text-muted">
            Target role: <span className="font-medium text-slate-200">{analysis.role}</span>
          </p>
        </div>
        <Button onClick={onAnalyzeAnother} variant="secondary">
          Analyze another resume
        </Button>
      </div>

      <Notification title="Analysis received" tone="success">
        These results show the skills, evidence, strengths, and improvements returned by the
        InterviewIQ API.
      </Notification>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card
          description="Evidence is shown exactly as returned by the resume analysis API."
          title="Skills found in your resume"
        >
          {foundSkills.length > 0 ? (
            <ul className="divide-y divide-line/70 px-5 sm:px-6">
              {foundSkills.map((skill, index) => (
                <li className="flex gap-3 py-4" key={`${skill.skill}-${index}`}>
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-emerald-300"
                    size={17}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-100">{skill.skill}</p>
                    {skill.evidence && (
                      <blockquote className="mt-2 border-l-2 border-accent/40 pl-3 text-xs leading-5 text-muted">
                        {skill.evidence}
                      </blockquote>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-5 py-5 sm:px-6">
              <p className="text-sm text-muted">No skills were marked as found in this response.</p>
            </div>
          )}
        </Card>

        <Card
          description="These are the role-related skills the API did not find in the resume."
          title="Skills not found"
        >
          {missingSkills.length > 0 ? (
            <ul className="divide-y divide-line/70 px-5 sm:px-6">
              {missingSkills.map((skill, index) => (
                <li className="flex gap-3 py-4" key={`${skill.skill}-${index}`}>
                  <CircleHelp
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-slate-500"
                    size={17}
                  />
                  <p className="text-sm font-medium text-slate-200">{skill.skill}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-5 py-5 sm:px-6">
              <p className="text-sm text-muted">No unmatched skills were returned.</p>
            </div>
          )}
        </Card>

        <Card title="Strengths">
          {analysis.response.strengths.length > 0 ? (
            <ul className="grid gap-3 px-5 py-5 sm:px-6">
              {analysis.response.strengths.map((strength, index) => (
                <li className="flex gap-2.5 text-sm leading-6 text-slate-300" key={`${strength}-${index}`}>
                  <Sparkles
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-accent"
                    size={14}
                  />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-5 text-sm text-muted sm:px-6">No strengths were returned.</p>
          )}
        </Card>

        <Card title="Suggestions for improvement">
          {analysis.response.improvements.length > 0 ? (
            <ul className="grid gap-3 px-5 py-5 sm:px-6">
              {analysis.response.improvements.map((improvement, index) => (
                <li
                  className="flex gap-2.5 text-sm leading-6 text-slate-300"
                  key={`${improvement}-${index}`}
                >
                  <FileSearch
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-accent"
                    size={14}
                  />
                  <span>{improvement}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-5 text-sm text-muted sm:px-6">
              No improvement suggestions were returned.
            </p>
          )}
        </Card>
      </div>
    </motion.section>
  );
}
