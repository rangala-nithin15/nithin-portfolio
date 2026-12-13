"use client";

import { useEffect, useState } from "react";
import { usePreferences } from "@/context/PreferencesContext";

export function useReducedMotion(): boolean {
  const { preferences } = usePreferences();
  const [osReduced, setOsReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setOsReduced(mediaQuery.matches);
    update();

    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  if (preferences.motion === "reduced") return true;
  if (preferences.motion === "full") return false;
  return osReduced;
}
