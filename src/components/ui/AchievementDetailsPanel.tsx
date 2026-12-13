import { Award, ChevronLeft, ChevronRight, Eye, RotateCcw } from "lucide-react";
import { ACHIEVEMENT_ITEMS, type AchievementItem } from "@/data/portfolio";
import { Button } from "./Button";

interface AchievementDetailsPanelProps {
  achievement: AchievementItem;
  isFocused: boolean;
  onPrev: () => void;
  onNext: () => void;
  onInspect: () => void;
  onReset: () => void;
}

export function AchievementDetailsPanel({
  achievement,
  isFocused,
  onPrev,
  onNext,
  onInspect,
  onReset,
}: AchievementDetailsPanelProps) {
  const index = ACHIEVEMENT_ITEMS.findIndex((a) => a.id === achievement.id);

  return (
    <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C0C7D1]/10 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Award
              className="h-4 w-4"
              style={{ color: achievement.accentColor }}
            />
            <span
              className="font-mono text-[11px] uppercase tracking-[0.2em]"
              style={{ color: achievement.accentColor }}
            >
              {achievement.position} · {achievement.event}
            </span>
          </div>

          <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
            {achievement.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#C0C7D1]">
            {achievement.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            onClick={onPrev}
            aria-label="Previous Award"
            className="px-3 py-1.5 text-xs"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous Award
          </Button>
          <Button
            variant="secondary"
            onClick={onNext}
            aria-label="Next Award"
            className="px-3 py-1.5 text-xs"
          >
            Next Award
            <ChevronRight className="h-4 w-4" />
          </Button>
          {!isFocused ? (
            <Button
              variant="primary"
              onClick={onInspect}
              className="px-3 py-1.5 text-xs"
            >
              <Eye className="h-3.5 w-3.5" />
              Inspect Award
            </Button>
          ) : (
            <Button
              variant="ghost"
              onClick={onReset}
              className="px-3 py-1.5 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Full Museum
            </Button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm leading-relaxed text-[#8B95A5]">
            {achievement.description}
          </p>
          {achievement.relatedProject ? (
            <p className="font-mono text-xs text-[#00D9FF]">
              Related Project: {achievement.relatedProject}
            </p>
          ) : null}
        </div>
        <div className="text-right font-mono text-[11px] text-[#8B95A5]">
          <p>
            Award {index + 1} of {ACHIEVEMENT_ITEMS.length}
          </p>
          <p className="mt-0.5 text-[10px]">
            3D trophies are illustrative artistic representations.
          </p>
        </div>
      </div>
    </div>
  );
}
