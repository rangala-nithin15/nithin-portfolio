"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lightbulb, RotateCcw } from "lucide-react";
import {
  ABOUT_HOTSPOTS,
  PORTFOLIO_DATA,
  type RoomHotspotId,
} from "@/data/portfolio";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { SectionShell } from "@/components/ui/SectionShell";
import { BodyText } from "@/components/ui/Typography";

gsap.registerPlugin(ScrollTrigger);

const DeveloperRoomCanvas = dynamic(
  () =>
    import("@/components/scenes/room/DeveloperRoomCanvas").then(
      (mod) => mod.DeveloperRoomCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#050608]">
        <LoadingIndicator label="LOADING WORKSPACE" />
      </div>
    ),
  }
);

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inViewport = useInViewport(sectionRef);
  const reducedMotion = useReducedMotion();

  const [revealProgress, setRevealProgress] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<RoomHotspotId | null>(
    null
  );
  const [roomLightOn, setRoomLightOn] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const proxy = { progress: 0 };
    const tween = gsap.to(proxy, {
      progress: 1,
      duration: 1.6,
      ease: "power2.out",
      paused: true,
      onUpdate: () => {
        setRevealProgress(proxy.progress);
      },
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 78%",
      once: true,
      onEnter: () => tween.play(),
    });

    // If already in view on initial load / direct anchor jump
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
  const activeHotspot = useMemo(
    () =>
      ABOUT_HOTSPOTS.find((h) => h.id === selectedHotspot) ?? ABOUT_HOTSPOTS[0],
    [selectedHotspot]
  );

  return (
    <SectionShell
      id="about"
      eyebrow="01 // Developer Workspace"
      title="ABOUT ME — Developer Workspace"
    >
      <div
        ref={sectionRef}
        className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
      >
        {/* Left: Interactive 3D Miniature Developer Room */}
        <div className="min-w-0 w-full lg:col-span-7">
          <div
            className="relative h-[360px] w-full overflow-hidden rounded-sm border border-[#C0C7D1]/15 bg-[#050608] sm:h-[460px]"
            style={{ touchAction: "pan-y" }}
          >
            <DeveloperRoomCanvas
              inViewport={inViewport}
              revealProgress={effectiveReveal}
              selectedHotspot={selectedHotspot}
              roomLightOn={roomLightOn}
              onSelectHotspot={(id) => setSelectedHotspot(id)}
              onToggleRoomLight={() => setRoomLightOn((prev) => !prev)}
            />

            {/* Top-left subtle telemetry + Room Light + Reset Camera */}
            <div className="pointer-events-none absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B95A5]">
                Isometric Studio · Click bulb or objects
              </span>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRoomLightOn((prev) => !prev)}
                  aria-pressed={roomLightOn}
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                    roomLightOn
                      ? "border-[#FFF1BC]/70 bg-[#FFF1BC]/15 text-[#FFF1BC]"
                      : "border-[#C0C7D1]/25 bg-[#0D1015]/90 text-[#C0C7D1] hover:border-[#FFF1BC]/50 hover:text-[#FFF1BC]"
                  }`}
                >
                  <Lightbulb className="h-3 w-3" />
                  {roomLightOn ? "Turn Room Light Off" : "Turn Room Light On"}
                </button>

                {selectedHotspot ? (
                  <button
                    type="button"
                    onClick={() => setSelectedHotspot(null)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#00D9FF]/45 bg-[#0D1015]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/15 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset Camera
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {/* Accessible HTML Hotspot Selector */}
          <div
            role="group"
            aria-label="Developer room hotspots"
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            {ABOUT_HOTSPOTS.map((spot) => {
              const active = selectedHotspot === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedHotspot(spot.id)}
                  aria-pressed={active}
                  className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                      : "border-[#C0C7D1]/15 bg-[#0D1015] text-[#C0C7D1] hover:border-[#C0C7D1]/35 hover:text-[#F5F5F5]"
                  }`}
                >
                  {spot.label}
                </button>
              );
            })}
            {selectedHotspot ? (
              <Button
                variant="ghost"
                onClick={() => setSelectedHotspot(null)}
                className="px-3 py-1.5 font-mono text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Default View
              </Button>
            ) : null}
          </div>
        </div>

        {/* Right: Verified About Me & Hotspot Details */}
        <div className="min-w-0 w-full space-y-5 lg:col-span-5">
          {/* Core Placement Introduction */}
          <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
              Engineering Profile
            </p>
            <BodyText className="mt-2.5">{PORTFOLIO_DATA.summary}</BodyText>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#C0C7D1]/10 pt-4 text-xs">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                  Institution
                </span>
                <span className="mt-0.5 block font-medium text-[#F5F5F5]">
                  {PORTFOLIO_DATA.education.institution}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                  Degree & Graduation
                </span>
                <span className="mt-0.5 block font-medium text-[#F5F5F5]">
                  B.E. CSE · {PORTFOLIO_DATA.education.period}
                </span>
                <span className="font-mono text-[11px] text-[#00D9FF]">
                  CGPA {PORTFOLIO_DATA.education.cgpa}
                </span>
              </div>
            </div>
          </div>

          {/* Active Hotspot Inspector */}
          <div className="rounded-sm border border-[#00D9FF]/30 bg-[#0D1015] p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
                {activeHotspot.eyebrow}
              </p>
              <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C0C7D1]">
                {activeHotspot.label}
              </span>
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]">
              {activeHotspot.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#8B95A5] sm:text-sm">
              {activeHotspot.description}
            </p>
            <ul className="mt-3 space-y-1.5 border-t border-[#C0C7D1]/10 pt-3 text-xs text-[#C0C7D1]">
              {activeHotspot.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[#00D9FF]"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
