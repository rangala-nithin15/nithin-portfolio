import { Award, ExternalLink, Info } from "lucide-react";
import type { ProjectWorldMeta } from "@/data/portfolio";
import { LinkButton } from "./Button";
import { ProjectArchitecture } from "./ProjectArchitecture";

interface ProjectDetailsPanelProps {
  project: ProjectWorldMeta;
}

export function ProjectDetailsPanel({ project }: ProjectDetailsPanelProps) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Problem, Solution & Features */}
        <div className="min-w-0 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="font-mono text-[11px] uppercase tracking-[0.2em]"
              style={{ color: project.accentColor }}
            >
              {project.worldName}
            </span>
            {project.award ? (
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#F59E0B]">
                <Award className="h-3 w-3" />
                Verified Hackathon Award
              </span>
            ) : null}
          </div>

          <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
            {project.title}
          </h3>

          <div className="mt-4 space-y-3 text-xs leading-relaxed sm:text-sm">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                Problem Addressed
              </span>
              <p className="mt-1 text-[#C0C7D1]">{project.problem}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                Implemented Solution
              </span>
              <p className="mt-1 text-[#8B95A5]">{project.solution}</p>
            </div>
          </div>

          <ul className="mt-4 space-y-1.5 border-t border-[#C0C7D1]/10 pt-4 text-xs text-[#C0C7D1]">
            {project.documentedFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: project.accentColor }}
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          {project.award ? (
            <p className="mt-3 rounded-sm border border-[#F59E0B]/25 bg-[#050608] px-3 py-2 text-xs text-[#F5F5F5]">
              <strong className="text-[#F59E0B]">Award:</strong> {project.award}
            </p>
          ) : null}
        </div>

        {/* Right: Verified Stack, Links & Scope Note */}
        <div className="min-w-0 flex flex-col justify-between gap-4 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5 lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B95A5]">
              Verified Technology Stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-[#C0C7D1]/20 bg-[#050608] px-2.5 py-1 font-mono text-xs text-[#F5F5F5]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 rounded-sm border border-[#C0C7D1]/12 bg-[#050608] p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#00D9FF]">
                <Info className="h-3.5 w-3.5" />
                Simulation Scope & Transparency
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8B95A5]">
                {project.limitationNote}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[#C0C7D1]/10 pt-4">
            <LinkButton
              variant="secondary"
              href={project.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs"
            >
              GitHub Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </LinkButton>
            {project.liveDemoUrl ? (
              <LinkButton
                variant="primary"
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </LinkButton>
            ) : null}
          </div>
        </div>
      </div>

      {/* Accessible Technical Workflow */}
      <ProjectArchitecture
        workflow={project.workflow}
        accentColor={project.accentColor}
      />
    </div>
  );
}
