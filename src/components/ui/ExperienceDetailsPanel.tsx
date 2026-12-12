import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { CAREER_MILESTONES, type CareerMilestone } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";

interface ExperienceDetailsPanelProps {
  milestone: CareerMilestone;
  isFocused: boolean;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
}

export function ExperienceDetailsPanel({
  milestone,
  isFocused,
  onPrev,
  onNext,
  onReset,
}: ExperienceDetailsPanelProps) {
  const currentIndex = CAREER_MILESTONES.findIndex((m) => m.id === milestone.id);

  return (
    <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C0C7D1]/10 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: milestone.accentColor }}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
              Step {milestone.stepNumber} · {milestone.period}
            </span>
            {milestone.isAspiration ? (
              <span className="rounded-sm border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F59E0B]">
                Career Aspiration (Target Direction)
              </span>
            ) : null}
          </div>

          <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
            {milestone.organization}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#C0C7D1]">
            {milestone.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            onClick={onPrev}
            aria-label="Previous Milestone"
            className="px-3 py-1.5 text-xs"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button
            variant="secondary"
            onClick={onNext}
            aria-label="Next Milestone"
            className="px-3 py-1.5 text-xs"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
          {isFocused ? (
            <Button
              variant="ghost"
              onClick={onReset}
              aria-label="Reset View to Full Journey"
              className="px-3 py-1.5 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Full Journey
            </Button>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="text-sm leading-relaxed text-[#8B95A5]">
            {milestone.summary}
          </p>
          <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#C0C7D1] sm:text-sm">
            {milestone.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: milestone.accentColor }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B95A5]">
            Focus Areas & Technologies
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {milestone.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-[#C0C7D1]/20 bg-[#050608] px-2.5 py-1 font-mono text-xs text-[#C0C7D1]"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] text-[#8B95A5]">
            Milestone {currentIndex + 1} of {CAREER_MILESTONES.length}
          </p>
        </div>
      </div>
    </div>
  );
}
