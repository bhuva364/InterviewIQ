"use client";

import { MotionConfig } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import {
  getPreferencesSnapshot,
  getServerPreferencesSnapshot,
  resetPreferences as clearStoredPreferences,
  savePreferences,
  subscribePreferences,
  type UserPreferences,
} from "@/lib/preferences";
import type { ActiveInterviewSession } from "@/types/interview";
import type { SectionId } from "@/types/navigation";
import type { ResumeAnalysisSession } from "@/types/resume";

interface WorkspaceContextValue {
  activeSection: SectionId;
  visitedSections: SectionId[];
  resumeAnalysis: ResumeAnalysisSession | null;
  interviewSession: ActiveInterviewSession | null;
  hasStartedInterview: boolean;
  preferences: UserPreferences;
  navigateSection: (section: SectionId) => void;
  setResumeAnalysis: Dispatch<SetStateAction<ResumeAnalysisSession | null>>;
  setInterviewSession: Dispatch<SetStateAction<ActiveInterviewSession | null>>;
  setHasStartedInterview: Dispatch<SetStateAction<boolean>>;
  updatePreferences: (patch: Partial<UserPreferences>) => boolean;
  resetPreferences: () => boolean;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<SectionId>("dashboard");
  const [visitedSections, setVisitedSections] = useState<SectionId[]>(["dashboard"]);
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysisSession | null>(null);
  const [interviewSession, setInterviewSession] = useState<ActiveInterviewSession | null>(null);
  const [hasStartedInterview, setHasStartedInterview] = useState(false);

  const preferences = useSyncExternalStore(
    subscribePreferences,
    getPreferencesSnapshot,
    getServerPreferencesSnapshot,
  );

  const navigateSection = useCallback((section: SectionId) => {
    setActiveSection(section);
    setVisitedSections((visited) =>
      visited.includes(section) ? visited : [...visited, section],
    );
  }, []);

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    const current = getPreferencesSnapshot();
    return savePreferences({ ...current, ...patch });
  }, []);

  const resetPreferences = useCallback(() => {
    return clearStoredPreferences();
  }, []);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      activeSection,
      visitedSections,
      resumeAnalysis,
      interviewSession,
      hasStartedInterview,
      preferences,
      navigateSection,
      setResumeAnalysis,
      setInterviewSession,
      setHasStartedInterview,
      updatePreferences,
      resetPreferences,
    }),
    [
      activeSection,
      visitedSections,
      resumeAnalysis,
      interviewSession,
      hasStartedInterview,
      preferences,
      navigateSection,
      updatePreferences,
      resetPreferences,
    ],
  );

  return (
    <WorkspaceContext.Provider value={value}>
      <MotionConfig reducedMotion={preferences.reducedMotion ? "always" : "user"}>
        {children}
      </MotionConfig>
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider.");
  }
  return context;
}
