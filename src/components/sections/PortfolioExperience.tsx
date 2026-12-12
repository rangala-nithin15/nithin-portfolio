"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Navbar } from "@/components/ui/Navbar";
import { RecruiterQuickView } from "@/components/ui/RecruiterQuickView";
import { ResumeNoticeModal } from "@/components/ui/ResumeNoticeModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { FuturePlaceholders } from "@/components/sections/FuturePlaceholders";

export function PortfolioExperience() {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);

  return (
    <>
      <Navbar onOpenQuickView={() => setQuickViewOpen(true)} />

      <main id="main-content" className="flex-1">
        <HeroSection onOpenResumeNotice={() => setResumeNoticeOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <FuturePlaceholders onOpenQuickView={() => setQuickViewOpen(true)} />
      </main>

      <footer className="border-t border-[#C0C7D1]/10 bg-[#050608] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#8B95A5]">
          <p className="font-mono tracking-wider">
            {PORTFOLIO_DATA.brand} — {PORTFOLIO_DATA.name}
          </p>
          <p>Phase 4 · Interactive 3D Project Worlds</p>
        </div>
      </footer>

      <RecruiterQuickView
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />

      <ResumeNoticeModal
        open={resumeNoticeOpen}
        onClose={() => setResumeNoticeOpen(false)}
        onOpenQuickView={() => setQuickViewOpen(true)}
      />
    </>
  );
}
