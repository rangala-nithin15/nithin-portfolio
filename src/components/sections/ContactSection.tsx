"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";
import type { ContactChannelId } from "@/data/portfolio";
import { useHasEnteredViewport, useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ContactChannels } from "@/components/ui/ContactChannels";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { SectionShell } from "@/components/ui/SectionShell";

gsap.registerPlugin(ScrollTrigger);

const CommunicationStationCanvas = dynamic(
  () =>
    import("@/components/scenes/contact/CommunicationStationCanvas").then(
      (mod) => mod.CommunicationStationCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#050608]">
        <LoadingIndicator label="INITIALIZING UPLINK STATION" />
      </div>
    ),
  }
);

interface ContactSectionProps {
  onOpenQuickView: () => void;
  onOpenResumeNotice: () => void;
}

export function ContactSection({
  onOpenQuickView,
  onOpenResumeNotice,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nearViewport = useHasEnteredViewport(sectionRef, "700px 0px");
  const inViewport = useInViewport(sectionRef, "150px 0px");
  const reducedMotion = useReducedMotion();

  const [revealProgress, setRevealProgress] = useState(0);
  const [selectedId, setSelectedId] = useState<ContactChannelId | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const el = sectionRef.current;
    if (!el) return;

    const proxy = { progress: 0 };
    const tween = gsap.to(proxy, {
      progress: 1,
      duration: 1.35,
      ease: "power2.out",
      paused: true,
      onUpdate: () => setRevealProgress(proxy.progress),
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 80%",
      once: true,
      onEnter: () => tween.play(),
    });

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      tween.play();
    }

    return () => {
      trigger.kill();
      tween.kill();
    };
  }, [reducedMotion]);

  const effectiveReveal = reducedMotion ? 1 : revealProgress;

  return (
    <SectionShell
      id="contact"
      eyebrow="07 // Communication Station"
      title="CONTACT — Establish a Connection"
    >
      <div ref={sectionRef} className="space-y-6">
        <p className="-mt-6 max-w-2xl text-sm text-[#8B95A5] sm:text-base">
          Let&apos;s connect and explore opportunities to build meaningful
          technology.
        </p>

        {/* Wide Cinematic Communication Station Canvas */}
        <div
          className="relative h-[360px] w-full overflow-hidden rounded-sm border border-[#C0C7D1]/15 bg-[#050608] sm:h-[460px] lg:h-[520px]"
          style={{ touchAction: "pan-y" }}
        >
          <CommunicationStationCanvas
            nearViewport={nearViewport}
            inViewport={inViewport}
            revealProgress={effectiveReveal}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId(id)}
          />

          <div className="pointer-events-none absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B95A5]">
              {selectedId
                ? `Channel Focused · ${selectedId.toUpperCase()}`
                : "Satellite Uplink · Select a terminal or channel"}
            </span>

            {selectedId ? (
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="pointer-events-auto inline-flex items-center gap-1.5 rounded-sm border border-[#00D9FF]/50 bg-[#0D1015]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/15 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset View
              </button>
            ) : null}
          </div>
        </div>

        {/* Accessible Contact Channels */}
        <ContactChannels
          selectedId={selectedId}
          onSelect={(id) => setSelectedId(id)}
          onOpenQuickView={onOpenQuickView}
          onOpenResumeNotice={onOpenResumeNotice}
        />
      </div>
    </SectionShell>
  );
}
