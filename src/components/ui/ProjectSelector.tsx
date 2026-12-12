import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { PROJECT_WORLDS, type ProjectWorldId } from "@/data/portfolio";
import { Button } from "./Button";

interface ProjectSelectorProps {
  activeWorld: ProjectWorldId;
  onSelect: (id: ProjectWorldId) => void;
  onPrev: () => void;
  onNext: () => void;
  onResetSimulation: () => void;
}

export function ProjectSelector({
  activeWorld,
  onSelect,
  onPrev,
  onNext,
  onResetSimulation,
}: ProjectSelectorProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {/* Project Tabs */}
      <div
        role="tablist"
        aria-label="Interactive Project Worlds"
        className="flex flex-wrap items-center gap-2"
      >
        {PROJECT_WORLDS.map((project, idx) => {
          const active = project.id === activeWorld;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(project.id)}
              className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer ${
                active
                  ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                  : "border-[#C0C7D1]/15 bg-[#0D1015] text-[#C0C7D1] hover:border-[#C0C7D1]/35 hover:text-[#F5F5F5]"
              }`}
            >
              <span className="opacity-65">0{idx + 1}</span>
              <span>{project.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Navigation & Reset Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          onClick={onPrev}
          aria-label="Previous Project"
          className="px-3 py-1.5 text-xs"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button
          variant="secondary"
          onClick={onNext}
          aria-label="Next Project"
          className="px-3 py-1.5 text-xs"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          onClick={onResetSimulation}
          aria-label="Reset Simulation"
          className="px-3 py-1.5 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Simulation
        </Button>
      </div>
    </div>
  );
}
