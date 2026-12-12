"use client";

import { useEffect } from "react";
import { Award, Briefcase, Code2, ExternalLink, GraduationCap, ShieldCheck, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { LinkButton } from "./Button";

interface RecruiterQuickViewProps {
  open: boolean;
  onClose: () => void;
}

export function RecruiterQuickView({ open, onClose }: RecruiterQuickViewProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#050608]/85"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div className="flex h-full w-full max-w-2xl flex-col border-l border-[#C0C7D1]/20 bg-[#0D1015]">
        <div className="flex items-center justify-between border-b border-[#C0C7D1]/15 px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
              Recruiter Quick-View
            </p>
            <h2
              id="quick-view-title"
              className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]"
            >
              {PORTFOLIO_DATA.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Recruiter Quick-View"
            className="rounded-sm border border-[#C0C7D1]/20 p-2 text-[#8B95A5] transition-colors hover:border-[#00D9FF]/50 hover:text-[#F5F5F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          {/* Header & Links */}
          <section className="space-y-3 border-b border-[#C0C7D1]/10 pb-6">
            <p className="text-sm font-medium text-[#C0C7D1]">
              {PORTFOLIO_DATA.title}
            </p>
            <p className="text-sm leading-relaxed text-[#8B95A5]">
              {PORTFOLIO_DATA.summary}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <LinkButton
                variant="secondary"
                href={PORTFOLIO_DATA.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </LinkButton>
              <LinkButton
                variant="secondary"
                href={PORTFOLIO_DATA.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5" />
              </LinkButton>
            </div>
          </section>

          {/* Education */}
          <section className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>
            <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium text-[#F5F5F5]">
                  {PORTFOLIO_DATA.education.institution}
                </h3>
                <span className="font-mono text-xs text-[#8B95A5]">
                  {PORTFOLIO_DATA.education.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-[#C0C7D1]">
                {PORTFOLIO_DATA.education.degree}
              </p>
              <p className="mt-1 font-mono text-xs text-[#00D9FF]">
                CGPA: {PORTFOLIO_DATA.education.cgpa}
              </p>
            </div>
          </section>

          {/* Internships */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
              <Briefcase className="h-4 w-4" />
              Internships
            </div>
            <div className="space-y-3">
              {PORTFOLIO_DATA.internships.map((item) => (
                <div
                  key={`${item.company}-${item.period}`}
                  className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608] p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-medium text-[#F5F5F5]">{item.role}</h3>
                    <span className="font-mono text-xs text-[#8B95A5]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-[#C0C7D1]">{item.company}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#8B95A5]">
                    {item.highlights.map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
              <Code2 className="h-4 w-4" />
              Key Projects
            </div>
            <div className="space-y-3">
              {PORTFOLIO_DATA.projects.map((project) => (
                <div
                  key={project.title}
                  className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608] p-4"
                >
                  <h3 className="font-medium text-[#F5F5F5]">{project.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#8B95A5]">
                    {project.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] px-2 py-0.5 font-mono text-[11px] text-[#C0C7D1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
              Technical Skills
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {PORTFOLIO_DATA.skills.map((group) => (
                <div
                  key={group.category}
                  className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608] p-3.5"
                >
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#C0C7D1]">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8B95A5]">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements & Certifications */}
          <div className="grid gap-6 sm:grid-cols-2">
            <section className="space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
                <Award className="h-4 w-4" />
                Achievements
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[#8B95A5]">
                {PORTFOLIO_DATA.achievements.map((ach) => (
                  <li
                    key={ach}
                    className="rounded-sm border border-[#C0C7D1]/10 bg-[#050608] px-3 py-2"
                  >
                    {ach}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
                <ShieldCheck className="h-4 w-4" />
                Certifications
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[#8B95A5]">
                {PORTFOLIO_DATA.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="rounded-sm border border-[#C0C7D1]/10 bg-[#050608] px-3 py-2"
                  >
                    <span className="text-[#F5F5F5]">{cert.title}</span>
                    <span className="mt-0.5 block font-mono text-[10px] text-[#00D9FF]">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
