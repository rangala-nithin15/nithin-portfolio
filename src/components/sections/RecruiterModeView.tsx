"use client";

import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  ACHIEVEMENT_ITEMS,
  CAREER_MILESTONES,
  CERTIFICATION_ITEMS,
  PORTFOLIO_DATA,
  PROJECT_WORLDS,
} from "@/data/portfolio";
import { Button, LinkButton } from "@/components/ui/Button";

interface RecruiterModeViewProps {
  onSwitchToImmersive: () => void;
  onOpenResumeNotice: () => void;
}

export function RecruiterModeView({
  onSwitchToImmersive,
  onOpenResumeNotice,
}: RecruiterModeViewProps) {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-6 pt-28 pb-16">
      {/* Banner / Home */}
      <section
        id="home"
        className="rounded-sm border border-[#00D9FF]/30 bg-[#0D1015] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
            <Layers className="h-4 w-4" />
            Recruiter Mode · HTML-First Portfolio
          </span>
          <Button
            variant="secondary"
            onClick={onSwitchToImmersive}
            className="text-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" />
            Switch to Immersive 3D Mode
          </Button>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
          {PORTFOLIO_DATA.name}
        </h1>
        <p className="mt-2 text-base font-medium text-[#C0C7D1]">
          {PORTFOLIO_DATA.title} · {PORTFOLIO_DATA.location}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#8B95A5]">
          {PORTFOLIO_DATA.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="primary" onClick={onOpenResumeNotice}>
            <FileText className="h-4 w-4" />
            View Resume
          </Button>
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

      {/* About & Education */}
      <section id="about" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
          <GraduationCap className="h-4 w-4" />
          01 // About & Education
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5 lg:col-span-2">
            <p className="text-sm leading-relaxed text-[#C0C7D1]">
              {PORTFOLIO_DATA.summary}
            </p>
          </div>
          <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5">
            <h2 className="font-semibold text-[#F5F5F5]">
              {PORTFOLIO_DATA.education.institution}
            </h2>
            <p className="mt-1 text-xs text-[#C0C7D1]">
              {PORTFOLIO_DATA.education.degree}
            </p>
            <p className="mt-3 font-mono text-xs text-[#8B95A5]">
              {PORTFOLIO_DATA.education.period}
            </p>
            <p className="mt-1 font-mono text-xs text-[#00D9FF]">
              CGPA: {PORTFOLIO_DATA.education.cgpa}
            </p>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="scroll-mt-24 space-y-4">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
          02 // Technical Skills
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.skills.map((group) => (
            <div
              key={group.category}
              className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-4"
            >
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#F5F5F5]">
                {group.category}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#8B95A5]">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
          <Briefcase className="h-4 w-4" />
          03 // Experience & Trajectory
        </div>
        <div className="space-y-3">
          {CAREER_MILESTONES.map((m) => (
            <div
              key={m.id}
              className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-semibold text-[#F5F5F5]">
                  {m.role} — {m.organization}
                </h2>
                <span className="font-mono text-xs text-[#8B95A5]">
                  {m.period}
                </span>
              </div>
              {m.isAspiration ? (
                <span className="mt-1 inline-block rounded-sm border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#F59E0B]">
                  Career Aspiration (Target Direction)
                </span>
              ) : null}
              <p className="mt-2 text-xs leading-relaxed text-[#8B95A5]">
                {m.summary}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#C0C7D1]">
                {m.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
          <Code2 className="h-4 w-4" />
          04 // Engineering Projects
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PROJECT_WORLDS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5"
            >
              <div>
                <h2 className="font-semibold text-[#F5F5F5]">
                  {project.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#8B95A5]">
                  {project.solution}
                </p>
                {project.award ? (
                  <p className="mt-2 font-mono text-[11px] text-[#F59E0B]">
                    {project.award}
                  </p>
                ) : null}
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608] px-2 py-0.5 font-mono text-[11px] text-[#C0C7D1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Achievements & Certifications */}
      <div className="grid gap-6 md:grid-cols-2">
        <section id="achievements" className="scroll-mt-24 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
            <Award className="h-4 w-4" />
            05 // Achievements
          </div>
          <div className="space-y-2.5">
            {ACHIEVEMENT_ITEMS.map((ach) => (
              <div
                key={ach.id}
                className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-4"
              >
                <h2 className="text-sm font-semibold text-[#F5F5F5]">
                  {ach.title}
                </h2>
                <p className="mt-0.5 text-xs text-[#C0C7D1]">
                  {ach.institution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="certifications" className="scroll-mt-24 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
            <ShieldCheck className="h-4 w-4" />
            06 // Certifications
          </div>
          <div className="space-y-2.5">
            {CERTIFICATION_ITEMS.map((cert) => (
              <div
                key={cert.id}
                className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-4"
              >
                <h2 className="text-sm font-semibold text-[#F5F5F5]">
                  {cert.title}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-[#00D9FF]">
                  {cert.issuer} · {cert.subjectArea}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-24 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-6"
      >
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
          07 // Contact
        </div>
        <p className="mt-2 text-sm text-[#8B95A5]">
          Connect via GitHub or LinkedIn, or review the resume availability
          notice.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <LinkButton
            variant="primary"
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
          <Button variant="ghost" onClick={onOpenResumeNotice}>
            <FileText className="h-4 w-4" />
            Resume Notice
          </Button>
        </div>
      </section>
    </div>
  );
}
