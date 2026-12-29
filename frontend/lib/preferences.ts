import {
  INTERVIEW_COUNTS,
  INTERVIEW_KINDS,
  type InterviewKind,
  type InterviewQuestionCount,
} from "@/types/interview";

export interface UserPreferences {
  defaultInterviewKind: InterviewKind;
  defaultInterviewCount: InterviewQuestionCount;
  reducedMotion: boolean;
}

export const PREFERENCES_STORAGE_KEY = "interviewiq.preferences.v1";

export const DEFAULT_PREFERENCES: UserPreferences = {
  defaultInterviewKind: "Technical",
  defaultInterviewCount: 5,
  reducedMotion: false,
};

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedSnapshot: UserPreferences = DEFAULT_PREFERENCES;

function parsePreferences(raw: string | null): UserPreferences {
  if (!raw) return DEFAULT_PREFERENCES;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return DEFAULT_PREFERENCES;
    }
    const record = parsed as Record<string, unknown>;
    const kind = INTERVIEW_KINDS.find((item) => item === record.defaultInterviewKind);
    const count = INTERVIEW_COUNTS.find((item) => item === record.defaultInterviewCount);
    const reducedMotion =
      typeof record.reducedMotion === "boolean"
        ? record.reducedMotion
        : DEFAULT_PREFERENCES.reducedMotion;

    return {
      defaultInterviewKind: kind ?? DEFAULT_PREFERENCES.defaultInterviewKind,
      defaultInterviewCount: count ?? DEFAULT_PREFERENCES.defaultInterviewCount,
      reducedMotion,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function getPreferencesSnapshot(): UserPreferences {
  if (typeof window === "undefined") {
    return DEFAULT_PREFERENCES;
  }

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
  } catch {
    return cachedSnapshot;
  }

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = parsePreferences(raw);
  }
  return cachedSnapshot;
}

export function getServerPreferencesSnapshot(): UserPreferences {
  return DEFAULT_PREFERENCES;
}

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribePreferences(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === PREFERENCES_STORAGE_KEY) {
      cachedRaw = undefined;
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function savePreferences(next: UserPreferences): boolean {
  if (typeof window === "undefined") return false;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(PREFERENCES_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedSnapshot = next;
    notifyListeners();
    return true;
  } catch {
    return false;
  }
}

export function resetPreferences(): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
    cachedRaw = null;
    cachedSnapshot = DEFAULT_PREFERENCES;
    notifyListeners();
    return true;
  } catch {
    return false;
  }
}
