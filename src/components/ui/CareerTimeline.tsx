import { CAREER_MILESTONES, type CareerMilestoneId } from "@/data/portfolio";

interface CareerTimelineProps {
  selectedId: CareerMilestoneId | null;
  onSelect: (id: CareerMilestoneId) => void;
}

export function CareerTimeline({ selectedId, onSelect }: CareerTimelineProps) {
  return (
    <div className="mt-6">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B95A5]">
        Chronological Timeline
      </p>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {CAREER_MILESTONES.map((milestone) => {
          const active = selectedId === milestone.id;
          return (
            <li key={milestone.id}>
              <button
                type="button"
                onClick={() => onSelect(milestone.id)}
                aria-pressed={active}
                className={`flex h-full w-full flex-col justify-between rounded-sm border p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-[#00D9FF] bg-[#00D9FF]/10"
                    : "border-[#C0C7D1]/15 bg-[#0D1015] hover:border-[#C0C7D1]/35"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                      {milestone.stepNumber} · {milestone.period}
                    </span>
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: milestone.accentColor }}
                    />
                  </div>
                  <h4 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#F5F5F5]">
                    {milestone.shortName}
                  </h4>
                  <p className="mt-1 text-xs text-[#C0C7D1]">{milestone.role}</p>
                </div>
                {milestone.isAspiration ? (
                  <span className="mt-3 inline-block font-mono text-[10px] uppercase tracking-wider text-[#F59E0B]">
                    Target Direction
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
