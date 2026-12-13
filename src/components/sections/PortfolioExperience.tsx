"use client";

import { useState } from "react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { RecruiterQuickView } from "@/components/ui/RecruiterQuickView";
import { ResumeNoticeModal } from "@/components/ui/ResumeNoticeModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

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
        <AchievementsSection />
        <CertificationsSection />
        <ContactSection
          onOpenQuickView={() => setQuickViewOpen(true)}
          onOpenResumeNotice={() => setResumeNoticeOpen(true)}
        />
      </main>

      <Footer />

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
