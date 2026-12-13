"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, Maximize2, Minimize2, RotateCcw, Sparkles } from "lucide-react";
import {
  SKILL_HARDWARE_NODES,
  type HardwareComponentId,
} from "@/data/portfolio";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { RgbPreset } from "@/components/scenes/skills/ExplodedComputer";
import { Button } from "@/components/ui/Button";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { SectionShell } from "@/components/ui/SectionShell";
import { SkillDetailsPanel } from "./SkillDetailsPanel";

gsap.registerPlugin(ScrollTrigger);

const SkillsCanvas = dynamic(
  () =>
    import("@/components/scenes/skills/SkillsCanvas").then(
      (mod) => mod.SkillsCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#050608]">
        <LoadingIndicator label="LOADING ARCHITECTURE" />
      </div>
    ),
  }
);

export function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inViewport = useInViewport(sectionRef);
  const reducedMotion = useReducedMotion();

  const [scrollExplode, setScrollExplode] = useState(0);
  const [manualMode, setManualMode] = useState<"auto" | "assembled" | "exploded">(
    "auto"
  );
  const [selectedId, setSelectedId] = useState<HardwareComponentId | null>(null);
  const [rgbPreset, setRgbPreset] = useState<RgbPreset>(() => {
    if (typeof window === "undefined") return "rainbow";
    const saved = window.localStorage.getItem("nithin-dev-rgb-preset");
    if (
      saved === "rainbow" ||
      saved === "ice-blue" ||
      saved === "cyber-purple" ||
      saved === "fire" ||
      saved === "off"
    ) {
      return saved;
    }
    return "rainbow";
  });

  const handleRgbChange = (preset: RgbPreset) => {
    setRgbPreset(preset);
    try {
      window.localStorage.setItem("nithin-dev-rgb-preset", preset);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (reducedMotion) return;

    const el = sectionRef.current;
    if (!el) return;

    const proxy = { progress: 0 };
    const tween = gsap.to(proxy, {
      progress: 1,
      duration: 1.2,
      ease: "power2.out",
      paused: true,
      onUpdate: () => setScrollExplode(proxy.progress),
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      once: true,
      onEnter: () => tween.play(),
    });

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      tween.play();
    }

    return () => {
      trigger.kill();
      tween.kill();
    };
  }, [reducedMotion]);

  const explodeProgress =
    manualMode === "assembled"
      ? 0
      : manualMode === "exploded"
      ? 1
      : reducedMotion
      ? 1
      : scrollExplode;

  const showLabels = explodeProgress > 0.35 || selectedId !== null;

  return (
    <SectionShell
      id="skills"
      eyebrow="02 // Engineering Architecture"
      title="TECHNICAL SKILLS — Engineering Architecture"
    >
      <div ref={sectionRef} className="space-y-6">
        {/* Wide Cinematic 3D Exploded Computer Architecture */}
        <div className="min-w-0 w-full">
          <div
            className="relative h-[420px] w-full overflow-hidden rounded-sm border border-[#C0C7D1]/15 bg-[#050608] sm:h-[520px] lg:h-[580px]"
            style={{ touchAction: "pan-y" }}
          >
            <SkillsCanvas
              inViewport={inViewport}
              explodeProgress={explodeProgress}
              selectedId={selectedId}
              showLabels={showLabels}
              rgbPreset={rgbPreset}
              onSelect={(id) => {
                setManualMode("exploded");
                setSelectedId(id);
              }}
            />

            {/* Top Controls Overlay */}
            <div className="pointer-events-none absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B95A5]">
                {explodeProgress > 0.5 ? "Exploded View" : "Assembled View"}
              </span>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setManualMode("assembled");
                    setSelectedId(null);
                  }}
                  aria-pressed={explodeProgress < 0.5}
                  className={`inline-flex items-center gap-1 rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                    explodeProgress < 0.5
                      ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                      : "border-[#C0C7D1]/25 bg-[#0D1015]/90 text-[#C0C7D1] hover:border-[#00D9FF]/50"
                  }`}
                >
                  <Minimize2 className="h-3 w-3" />
                  Assemble
                </button>

                <button
                  type="button"
                  onClick={() => setManualMode("exploded")}
                  aria-pressed={explodeProgress >= 0.5}
                  className={`inline-flex items-center gap-1 rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                    explodeProgress >= 0.5
                      ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                      : "border-[#C0C7D1]/25 bg-[#0D1015]/90 text-[#C0C7D1] hover:border-[#00D9FF]/50"
                  }`}
                >
                  <Maximize2 className="h-3 w-3" />
                  Explode
                </button>

                {selectedId ? (
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#C0C7D1]/25 bg-[#0D1015]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F5F5F5] hover:border-[#00D9FF]/50 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset View
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {/* Compact RGB Lighting Controls */}
          <div
            role="group"
            aria-label="RGB lighting presets"
            className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] px-3.5 py-2.5"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8B95A5]">
              <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
              RGB Lighting
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "rainbow", label: "Rainbow" },
                  { id: "ice-blue", label: "Ice Blue" },
                  { id: "cyber-purple", label: "Cyber Purple" },
                  { id: "fire", label: "Fire" },
                  { id: "off", label: "RGB Off" },
                ] as { id: RgbPreset; label: string }[]
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleRgbChange(preset.id)}
                  aria-pressed={rgbPreset === preset.id}
                  className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    rgbPreset === preset.id
                      ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                      : "border-[#C0C7D1]/15 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/35"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Accessible HTML Component Selector */}
          <div
            role="group"
            aria-label="Hardware skill categories"
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            {SKILL_HARDWARE_NODES.map((node) => {
              const active = selectedId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setManualMode("exploded");
                    setSelectedId(node.id);
                  }}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                      : "border-[#C0C7D1]/15 bg-[#0D1015] text-[#C0C7D1] hover:border-[#C0C7D1]/35 hover:text-[#F5F5F5]"
                  }`}
                >
                  <Layers className="h-3 w-3 opacity-70" />
                  {node.hardwareName}
                </button>
              );
            })}
            {selectedId ? (
              <Button
                variant="ghost"
                onClick={() => setSelectedId(null)}
                className="px-3 py-1.5 font-mono text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset View
              </Button>
            ) : null}
          </div>
        </div>

        {/* Complementary Skill Details Panel Underneath */}
        <div className="min-w-0 w-full">
          <SkillDetailsPanel
            selectedId={selectedId}
            onSelect={(id) => {
              setManualMode("exploded");
              setSelectedId(id);
            }}
          />
        </div>
      </div>
    </SectionShell>
  );
}
