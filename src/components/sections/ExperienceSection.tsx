"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";
import {
  CAREER_MILESTONES,
  type CareerMilestoneId,
} from "@/data/portfolio";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CareerTimeline } from "@/components/ui/CareerTimeline";
import { ExperienceDetailsPanel } from "@/components/ui/ExperienceDetailsPanel";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { SectionShell } from "@/components/ui/SectionShell";

gsap.registerPlugin(ScrollTrigger);

const CareerStaircaseCanvas = dynamic(
  () =>
    import("@/components/scenes/career/CareerStaircaseCanvas").then(
      (mod) => mod.CareerStaircaseCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#050608]">
        <LoadingIndicator label="BUILDING CAREER EXHIBITION" />
      </div>
    ),
  }
);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inViewport = useInViewport(sectionRef);
  const reducedMotion = useReducedMotion();

  const [revealProgress, setRevealProgress] = useState(0);
  const [selectedId, setSelectedId] = useState<CareerMilestoneId | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const el = sectionRef.current;
    if (!el) return;

    const proxy = { progress: 0 };
    const tween = gsap.to(proxy, {
      progress: 1,
      duration: 1.75,
      ease: "power2.out",
      paused: true,
      onUpdate: () => setRevealProgress(proxy.progress),
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 78%",
      once: true,
      onEnter: () => tween.play(),
    });

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      tween.play();
    }

    return () => {
      trigger.kill();
      tween.kill();
    };
  }, [reducedMotion]);

  const effectiveReveal = reducedMotion ? 1 : revealProgress;

  const activeMilestone = useMemo(
    () =>
      CAREER_MILESTONES.find((m) => m.id === selectedId) ?? CAREER_MILESTONES[0],
    [selectedId]
  );

  const handlePrev = () => {
    if (!selectedId) {
      setSelectedId(CAREER_MILESTONES[0].id);
      return;
    }
    const idx = CAREER_MILESTONES.findIndex((m) => m.id === selectedId);
    const prevIdx =
      (idx - 1 + CAREER_MILESTONES.length) % CAREER_MILESTONES.length;
    setSelectedId(CAREER_MILESTONES[prevIdx].id);
  };

  const handleNext = () => {
    if (!selectedId) {
      setSelectedId(CAREER_MILESTONES[0].id);
      return;
    }
    const idx = CAREER_MILESTONES.findIndex((m) => m.id === selectedId);
    const nextIdx = (idx + 1) % CAREER_MILESTONES.length;
    setSelectedId(CAREER_MILESTONES[nextIdx].id);
  };

  return (
    <SectionShell
      id="experience"
      eyebrow="03 // Career Exhibition"
      title="THE ASCENDING JOURNEY"
      phaseBadge="Phase 3 · 3D Career Staircase"
    >
      <div ref={sectionRef} className="space-y-6">
        <p className="-mt-6 max-w-2xl text-sm text-[#8B95A5] sm:text-base">
          Every milestone is a step toward building meaningful technology.
        </p>

        {/* Dominant Wide 3D Architectural Staircase Canvas */}
        <div
          className="relative h-[400px] w-full overflow-hidden rounded-sm border border-[#C0C7D1]/15 bg-[#050608] sm:h-[520px] lg:h-[580px]"
          style={{ touchAction: "pan-y" }}
        >
          <CareerStaircaseCanvas
            inViewport={inViewport}
            revealProgress={effectiveReveal}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId(id)}
          />

          {/* Top Bar Controls */}
          <div className="pointer-events-none absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B95A5]">
              {selectedId
                ? `Focused · ${activeMilestone.shortName}`
                : "Full Journey · Click any tower or milestone"}
            </span>

            {selectedId ? (
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="pointer-events-auto inline-flex items-center gap-1.5 rounded-sm border border-[#00D9FF]/50 bg-[#0D1015]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/15 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Full Journey
              </button>
            ) : null}
          </div>
        </div>

        {/* Complementary Non-Obstructive Details Panel */}
        <ExperienceDetailsPanel
          milestone={activeMilestone}
          isFocused={selectedId !== null}
          onPrev={handlePrev}
          onNext={handleNext}
          onReset={() => setSelectedId(null)}
        />

        {/* Accessible HTML Timeline Fallback & Quick Selector */}
        <CareerTimeline
          selectedId={selectedId}
          onSelect={(id) => setSelectedId(id)}
        />
      </div>
    </SectionShell>
  );
}
