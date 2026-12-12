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
