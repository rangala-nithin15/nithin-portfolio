"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type FontPreset = "professional" | "modern" | "classic";
export type TextSizePreset = "100" | "115" | "130";
export type MotionPreset = "system" | "full" | "reduced";
export type ViewingMode = "immersive" | "recruiter";
export type GraphicsQuality = "auto" | "high" | "balanced" | "low";

export interface UserPreferences {
  font: FontPreset;
  textSize: TextSizePreset;
  motion: MotionPreset;
  viewMode: ViewingMode;
  graphicsQuality: GraphicsQuality;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  font: "professional",
  textSize: "100",
  motion: "system",
  viewMode: "immersive",
  graphicsQuality: "auto",
};

const STORAGE_KEY = "nithin-dev-preferences";

interface PreferencesContextValue {
  preferences: UserPreferences;
  setPreference: <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => void;
  resetPreferences: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function applyPreferencesToDom(prefs: UserPreferences) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-font", prefs.font);
  root.setAttribute("data-text-size", prefs.textSize);
  root.setAttribute("data-motion", prefs.motion);
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    if (typeof window === "undefined") return DEFAULT_PREFERENCES;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserPreferences>;
        return { ...DEFAULT_PREFERENCES, ...parsed };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PREFERENCES;
  });

  useEffect(() => {
    applyPreferencesToDom(preferences);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage errors
    }
  }, [preferences]);

  const setPreference = useCallback(
    <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
      setPreferences((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
  }, []);

  return (
    <PreferencesContext.Provider
      value={{ preferences, setPreference, resetPreferences }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    return {
      preferences: DEFAULT_PREFERENCES,
      setPreference: () => {},
      resetPreferences: () => {},
    };
  }
  return ctx;
}
