import { ArrowRight } from "lucide-react";
import type { ProjectWorkflowStep } from "@/data/portfolio";

interface ProjectArchitectureProps {
  workflow: ProjectWorkflowStep[];
  accentColor: string;
}

export function ProjectArchitecture({
  workflow,
  accentColor,
}: ProjectArchitectureProps) {
  return (
    <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5">
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B95A5]">
        Technical Workflow Architecture
      </p>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {workflow.map((step, idx) => (
          <li
            key={step.label}
            className="relative flex flex-col justify-between rounded-sm border border-[#C0C7D1]/12 bg-[#050608] p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono text-[10px] uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                0{idx + 1} · Stage
              </span>
              {idx < workflow.length - 1 ? (
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#8B95A5]"
                />
              ) : null}
            </div>
            <p className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#F5F5F5]">
              {step.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#8B95A5]">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
