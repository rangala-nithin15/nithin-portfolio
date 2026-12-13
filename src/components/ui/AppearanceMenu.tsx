"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Type, X } from "lucide-react";
import {
  usePreferences,
  type FontPreset,
  type GraphicsQuality,
  type MotionPreset,
  type TextSizePreset,
  type ViewingMode,
} from "@/context/PreferencesContext";

export function AppearanceMenu() {
  const { preferences, setPreference, resetPreferences } = usePreferences();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="appearance-settings-panel"
        aria-label="Appearance and accessibility settings"
        className="inline-flex items-center gap-1.5 rounded-sm border border-[#C0C7D1]/25 bg-[#050608] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C0C7D1] transition-colors hover:border-[#00D9FF]/50 hover:text-[#00D9FF] cursor-pointer"
      >
        <Type className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Aa</span>
      </button>

      {open ? (
        <div
          id="appearance-settings-panel"
          role="dialog"
          aria-label="Appearance Settings"
          className="fixed inset-x-4 top-20 z-50 mx-auto max-w-sm rounded-sm border border-[#C0C7D1]/20 bg-[#0D1015] p-4 shadow-2xl sm:absolute sm:inset-x-auto sm:top-auto sm:right-0 sm:mt-2 sm:w-80"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[#C0C7D1]/12 pb-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00D9FF]">
              Appearance & Accessibility
            </span>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close appearance settings"
              className="rounded-sm p-1 text-[#8B95A5] hover:text-[#F5F5F5] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3.5 text-xs">
            {/* Font Style */}
            <div>
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                Font Style
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "professional", label: "Professional" },
                    { id: "modern", label: "Modern" },
                    { id: "classic", label: "Classic" },
                  ] as { id: FontPreset; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreference("font", item.id)}
                    aria-pressed={preferences.font === item.id}
                    className={`rounded-sm border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      preferences.font === item.id
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                        : "border-[#C0C7D1]/15 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/35"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Text Size */}
            <div>
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                Text Size
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "100", label: "100%" },
                    { id: "115", label: "115%" },
                    { id: "130", label: "130%" },
                  ] as { id: TextSizePreset; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreference("textSize", item.id)}
                    aria-pressed={preferences.textSize === item.id}
                    className={`rounded-sm border px-2 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                      preferences.textSize === item.id
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                        : "border-[#C0C7D1]/15 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/35"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Viewing Mode */}
            <div>
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                Viewing Mode
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: "immersive", label: "Immersive 3D" },
                    { id: "recruiter", label: "Recruiter Mode" },
                  ] as { id: ViewingMode; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreference("viewMode", item.id)}
                    aria-pressed={preferences.viewMode === item.id}
                    className={`rounded-sm border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      preferences.viewMode === item.id
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                        : "border-[#C0C7D1]/15 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/35"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Motion Preference */}
            <div>
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                Motion
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "system", label: "System" },
                    { id: "full", label: "Full" },
                    { id: "reduced", label: "Reduced" },
                  ] as { id: MotionPreset; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreference("motion", item.id)}
                    aria-pressed={preferences.motion === item.id}
                    className={`rounded-sm border px-2 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      preferences.motion === item.id
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                        : "border-[#C0C7D1]/15 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/35"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Graphics Quality */}
            <div>
              <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                3D Graphics Quality
              </span>
              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: "auto", label: "Auto" },
                    { id: "high", label: "High" },
                    { id: "balanced", label: "Bal" },
                    { id: "low", label: "Low" },
                  ] as { id: GraphicsQuality; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreference("graphicsQuality", item.id)}
                    aria-pressed={preferences.graphicsQuality === item.id}
                    className={`rounded-sm border px-1.5 py-1.5 font-mono text-[10px] transition-colors cursor-pointer ${
                      preferences.graphicsQuality === item.id
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                        : "border-[#C0C7D1]/15 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/35"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#C0C7D1]/12 pt-2.5">
              <button
                type="button"
                onClick={resetPreferences}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-[#C0C7D1]/20 bg-[#050608] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C0C7D1] transition-colors hover:border-[#00D9FF]/50 hover:text-[#00D9FF] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset to Defaults
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
