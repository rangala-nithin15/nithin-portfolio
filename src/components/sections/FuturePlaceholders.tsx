"use client";

import { ExternalLink, Layers } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "@/components/animations/Reveal";
import { Button, LinkButton } from "@/components/ui/Button";
import { SectionShell } from "@/components/ui/SectionShell";
import { BodyText } from "@/components/ui/Typography";

interface FuturePlaceholdersProps {
  onOpenQuickView: () => void;
}

export function FuturePlaceholders({ onOpenQuickView }: FuturePlaceholdersProps) {
  return (
    <>
      {/* About */}
      <SectionShell
        id="about"
        eyebrow="01 // Profile"
        title="Engineering Foundation"
        phaseBadge="Phase 2 — Developer Room"
      >
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <BodyText>{PORTFOLIO_DATA.summary}</BodyText>
            </div>
            <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00D9FF]">
                Education
              </p>
              <h3 className="mt-2 font-medium text-[#F5F5F5]">
                {PORTFOLIO_DATA.education.institution}
              </h3>
              <p className="mt-1 text-xs text-[#C0C7D1]">
                {PORTFOLIO_DATA.education.degree}
              </p>
              <div className="mt-3 flex items-center justify-between font-mono text-xs text-[#8B95A5]">
                <span>{PORTFOLIO_DATA.education.period}</span>
                <span className="text-[#00D9FF]">
                  CGPA {PORTFOLIO_DATA.education.cgpa}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </SectionShell>

      {/* Skills */}
      <SectionShell
        id="skills"
        eyebrow="02 // Capabilities"
        title="Technical Skills"
        phaseBadge="Phase 2 — Interactive Workstation"
      >
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#00D9FF]">
                  {group.category}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C0C7D1]">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </SectionShell>

      {/* Experience */}
      <SectionShell
        id="experience"
        eyebrow="03 // Trajectory"
        title="Internship Experience"
        phaseBadge="Phase 3 — 3D Career Staircase"
      >
        <Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {PORTFOLIO_DATA.internships.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="flex flex-col justify-between rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#00D9FF]">
                    {item.period}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-xs text-[#C0C7D1]">{item.company}</p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#8B95A5]">
                  {item.highlights[0]}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </SectionShell>

      {/* Projects */}
      <SectionShell
        id="projects"
        eyebrow="04 // Systems"
        title="Engineering Projects"
        phaseBadge="Phase 4 — Interactive Project Worlds"
      >
        <Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {PORTFOLIO_DATA.projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5"
              >
                <div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#8B95A5]">
                    {project.summary}
                  </p>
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
        </Reveal>
      </SectionShell>

      {/* Achievements */}
      <SectionShell
        id="achievements"
        eyebrow="05 // Recognition"
        title="Achievements"
        phaseBadge="Phase 5 — Trophy Museum"
      >
        <Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {PORTFOLIO_DATA.achievements.map((item) => (
              <div
                key={item}
                className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] px-5 py-4 text-sm text-[#F5F5F5]"
              >
                {item}
              </div>
            ))}
          </div>
        </Reveal>
      </SectionShell>

      {/* Certifications */}
      <SectionShell
        id="certifications"
        eyebrow="06 // Credentials"
        title="Certifications"
        phaseBadge="Phase 5 — Certificate Exhibition"
      >
        <Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {PORTFOLIO_DATA.certifications.map((cert) => (
              <div
                key={cert.title}
                className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] px-5 py-4"
              >
                <p className="text-sm font-medium text-[#F5F5F5]">{cert.title}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#00D9FF]">
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </SectionShell>

      {/* Contact */}
      <SectionShell
        id="contact"
        eyebrow="07 // Connect"
        title="Contact Station"
        phaseBadge="Phase 5 — Interactive Contact Station"
      >
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <BodyText>
                Connect via GitHub or LinkedIn, or open Recruiter Quick-View for
                a complete overview of education, internships, projects, and
                certifications.
              </BodyText>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={onOpenQuickView}>
                <Layers className="h-4 w-4" />
                Recruiter Quick-View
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
          </div>
        </Reveal>
      </SectionShell>
    </>
  );
}
