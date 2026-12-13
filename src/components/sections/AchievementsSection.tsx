"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  ACHIEVEMENT_ITEMS,
  type AchievementId,
} from "@/data/portfolio";
import { useHasEnteredViewport, useInViewport } from "@/hooks/useInViewport";
import { AchievementDetailsPanel } from "@/components/ui/AchievementDetailsPanel";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { SectionShell } from "@/components/ui/SectionShell";

const TrophyMuseumCanvas = dynamic(
  () =>
    import("@/components/scenes/achievements/TrophyMuseumCanvas").then(
      (mod) => mod.TrophyMuseumCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#050608]">
        <LoadingIndicator label="OPENING TROPHY MUSEUM" />
      </div>
    ),
  }
);

export function AchievementsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nearViewport = useHasEnteredViewport(sectionRef, "700px 0px");
  const inViewport = useInViewport(sectionRef, "150px 0px");

  const [selectedId, setSelectedId] = useState<AchievementId | null>(null);

  const activeAchievement = useMemo(
    () =>
      ACHIEVEMENT_ITEMS.find((a) => a.id === selectedId) ?? ACHIEVEMENT_ITEMS[0],
    [selectedId]
  );

  const handlePrev = () => {
    if (!selectedId) {
      setSelectedId(ACHIEVEMENT_ITEMS[0].id);
      return;
    }
    const idx = ACHIEVEMENT_ITEMS.findIndex((a) => a.id === selectedId);
    setSelectedId(
      ACHIEVEMENT_ITEMS[
        (idx - 1 + ACHIEVEMENT_ITEMS.length) % ACHIEVEMENT_ITEMS.length
      ].id
    );
  };

  const handleNext = () => {
    if (!selectedId) {
      setSelectedId(ACHIEVEMENT_ITEMS[0].id);
      return;
    }
    const idx = ACHIEVEMENT_ITEMS.findIndex((a) => a.id === selectedId);
    setSelectedId(
      ACHIEVEMENT_ITEMS[(idx + 1) % ACHIEVEMENT_ITEMS.length].id
    );
  };

  return (
    <SectionShell
      id="achievements"
      eyebrow="05 // Recognition"
      title="ACHIEVEMENTS — The Trophy Museum"
    >
      <div ref={sectionRef} className="space-y-6">
        <p className="-mt-6 max-w-2xl text-sm text-[#8B95A5] sm:text-base">
          Milestones that reflect innovation, problem-solving and continuous
          learning.
        </p>

        {/* Wide Cinematic Trophy Museum Canvas */}
        <div
          className="relative h-[380px] w-full overflow-hidden rounded-sm border border-[#C0C7D1]/15 bg-[#050608] sm:h-[480px] lg:h-[540px]"
          style={{ touchAction: "pan-y" }}
        >
          <TrophyMuseumCanvas
            nearViewport={nearViewport}
            inViewport={inViewport}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId(id)}
          />

          <div className="pointer-events-none absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B95A5]">
              {selectedId
                ? `Inspecting · ${activeAchievement.position}`
                : "Full Museum · Click any cabinet or award"}
            </span>

            {selectedId ? (
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="pointer-events-auto inline-flex items-center gap-1.5 rounded-sm border border-[#00D9FF]/50 bg-[#0D1015]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/15 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset View
              </button>
            ) : null}
          </div>
        </div>

        {/* Accessible Award Selector Tabs */}
        <div
          role="group"
          aria-label="Awards and recognitions"
          className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ACHIEVEMENT_ITEMS.map((item) => {
            const active = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={active}
                className={`rounded-sm border p-3.5 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-[#00D9FF] bg-[#00D9FF]/10"
                    : "border-[#C0C7D1]/15 bg-[#0D1015] hover:border-[#C0C7D1]/35"
                }`}
              >
                <span
                  className="block font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: item.accentColor }}
                >
                  {item.position}
                </span>
                <span className="mt-1 block text-xs font-semibold text-[#F5F5F5]">
                  {item.institution}
                </span>
                <span className="mt-0.5 block text-[11px] text-[#8B95A5]">
                  {item.event}
                </span>
              </button>
            );
          })}
        </div>

        {/* Complementary Details Panel */}
        <AchievementDetailsPanel
          achievement={activeAchievement}
          isFocused={selectedId !== null}
          onPrev={handlePrev}
          onNext={handleNext}
          onInspect={() => setSelectedId(activeAchievement.id)}
          onReset={() => setSelectedId(null)}
        />
      </div>
    </SectionShell>
  );
}
