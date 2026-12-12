"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useRef, useState } from "react";
import { ArrowDown, ExternalLink, FileText, FastForward } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button, LinkButton } from "@/components/ui/Button";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import type { IntroStageCallbacks } from "@/components/scenes/ProcessorAssembly";

const HeroCanvas = dynamic(
  () =>
    import("@/components/scenes/HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#050608]">
        <LoadingIndicator />
      </div>
    ),
  }
);

interface HeroSectionProps {
  onOpenResumeNotice: () => void;
}

export function HeroSection({ onOpenResumeNotice }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inViewport = useInViewport(sectionRef);
  const reducedMotion = useReducedMotion();
  const [introSkipped, setIntroSkipped] = useState(false);
  const [titleVisible, setTitleVisible] = useState(false);
  const [actionsVisible, setActionsVisible] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const handleSkip = useCallback(() => {
    setIntroSkipped(true);
    setTitleVisible(true);
    setActionsVisible(true);
    setIntroDone(true);
  }, []);

  const callbacks: IntroStageCallbacks = useMemo(
    () => ({
      onTitleReveal: () => setTitleVisible(true),
      onActionsReveal: () => setActionsVisible(true),
      onIntroComplete: () => setIntroDone(true),
    }),
    []
  );

  const showTitle = reducedMotion || introSkipped || titleVisible;
  const showActions = reducedMotion || introSkipped || actionsVisible;
  const showSkip = !reducedMotion && !introSkipped && !introDone;

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Intelligent Core Hero"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#050608] pt-24 pb-14 sm:items-center sm:pb-16"
    >
      {/* 3D Interactive Processor Canvas */}
      <div className="absolute inset-0 z-0" style={{ touchAction: "pan-y" }}>
        <HeroCanvas
          introSkipped={introSkipped}
          inViewport={inViewport}
          callbacks={callbacks}
        />
      </div>

      {/* Subtle directional vignette for legibility without obscuring the 3D core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050608] via-[#050608]/45 to-transparent sm:bg-gradient-to-r sm:from-[#050608]/90 sm:via-[#050608]/45 sm:to-transparent"
      />

      {/* Skip Intro Control */}
      {showSkip ? (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-6 bottom-6 z-30 inline-flex items-center gap-1.5 rounded-sm border border-[#C0C7D1]/25 bg-[#0D1015]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C0C7D1] transition-colors hover:border-[#00D9FF]/60 hover:text-[#00D9FF] cursor-pointer"
        >
          <FastForward className="h-3.5 w-3.5" />
          Skip Intro
        </button>
      ) : null}

      {/* Hero Content Overlay */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6">
        <div className="max-w-2xl">
          <div
            className={`transition-all duration-500 ${
              showTitle
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            }`}
          >
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#00D9FF]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
              Intelligent Core · {PORTFOLIO_DATA.location}
            </p>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              {PORTFOLIO_DATA.name}
            </h1>

            <p className="mt-3 text-base font-medium tracking-wide text-[#C0C7D1] sm:text-lg">
              {PORTFOLIO_DATA.title}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#8B95A5] sm:text-base">
              {PORTFOLIO_DATA.tagline}
            </p>
          </div>

          <div
            className={`mt-8 flex flex-wrap items-center gap-3 transition-all duration-500 ${
              showActions
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            }`}
          >
            <LinkButton variant="primary" href="#projects">
              Explore My Work
              <ArrowDown className="h-4 w-4" />
            </LinkButton>

            <Button variant="secondary" onClick={onOpenResumeNotice}>
              <FileText className="h-4 w-4" />
              View Resume
            </Button>

            <LinkButton
              variant="ghost"
              href={PORTFOLIO_DATA.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
              <ExternalLink className="h-3 w-3 opacity-60" />
            </LinkButton>

            <LinkButton
              variant="ghost"
              href={PORTFOLIO_DATA.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
              >
                <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              LinkedIn
              <ExternalLink className="h-3 w-3 opacity-60" />
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
