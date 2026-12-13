"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Eye, RotateCcw, ShieldCheck } from "lucide-react";
import {
  CERTIFICATION_ITEMS,
  type CertificationId,
} from "@/data/portfolio";
import { useHasEnteredViewport, useInViewport } from "@/hooks/useInViewport";
import { Button } from "@/components/ui/Button";
import { CredentialViewer } from "@/components/ui/CredentialViewer";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { SectionShell } from "@/components/ui/SectionShell";

const CertificateGalleryCanvas = dynamic(
  () =>
    import("@/components/scenes/certifications/CertificateGalleryCanvas").then(
      (mod) => mod.CertificateGalleryCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#050608]">
        <LoadingIndicator label="LOADING CREDENTIAL GALLERY" />
      </div>
    ),
  }
);

export function CertificationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nearViewport = useHasEnteredViewport(sectionRef, "700px 0px");
  const inViewport = useInViewport(sectionRef, "150px 0px");

  const [selectedId, setSelectedId] = useState<CertificationId | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);

  const activeCert = useMemo(
    () =>
      CERTIFICATION_ITEMS.find((c) => c.id === selectedId) ??
      CERTIFICATION_ITEMS[0],
    [selectedId]
  );

  const handleSelect = (id: CertificationId) => {
    setSelectedId(id);
  };

  const handlePrev = () => {
    if (!selectedId) {
      setSelectedId(CERTIFICATION_ITEMS[0].id);
      return;
    }
    const idx = CERTIFICATION_ITEMS.findIndex((c) => c.id === selectedId);
    setSelectedId(
      CERTIFICATION_ITEMS[
        (idx - 1 + CERTIFICATION_ITEMS.length) % CERTIFICATION_ITEMS.length
      ].id
    );
  };

  const handleNext = () => {
    if (!selectedId) {
      setSelectedId(CERTIFICATION_ITEMS[0].id);
      return;
    }
    const idx = CERTIFICATION_ITEMS.findIndex((c) => c.id === selectedId);
    setSelectedId(
      CERTIFICATION_ITEMS[(idx + 1) % CERTIFICATION_ITEMS.length].id
    );
  };

  return (
    <SectionShell
      id="certifications"
      eyebrow="06 // Credentials"
      title="CERTIFICATIONS — The Wall of Credentials"
    >
      <div ref={sectionRef} className="space-y-6">
        <p className="-mt-6 max-w-2xl text-sm text-[#8B95A5] sm:text-base">
          Continuous learning, demonstrated through professional
          certifications.
        </p>

        {/* Wide Cinematic Certificate Gallery Canvas */}
        <div
          className="relative h-[360px] w-full overflow-hidden rounded-sm border border-[#C0C7D1]/15 bg-[#050608] sm:h-[460px] lg:h-[520px]"
          style={{ touchAction: "pan-y" }}
        >
          <CertificateGalleryCanvas
            nearViewport={nearViewport}
            inViewport={inViewport}
            selectedId={selectedId}
            onSelect={(id) => {
              setSelectedId(id);
              setViewerOpen(true);
            }}
          />

          <div className="pointer-events-none absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B95A5]">
              {selectedId
                ? `Focused · ${activeCert.issuer}`
                : "Full Gallery · Click any framed credential"}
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

        {/* Accessible Credential Selector Cards */}
        <div
          role="group"
          aria-label="Verified Certifications"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CERTIFICATION_ITEMS.map((cert) => {
            const active = selectedId === cert.id;
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => handleSelect(cert.id)}
                aria-pressed={active}
                className={`flex flex-col justify-between rounded-sm border p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-[#00D9FF] bg-[#00D9FF]/10"
                    : "border-[#C0C7D1]/15 bg-[#0D1015] hover:border-[#C0C7D1]/35"
                }`}
              >
                <div>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider"
                    style={{ color: cert.accentColor }}
                  >
                    {cert.issuer}
                  </span>
                  <h3 className="mt-1.5 text-xs font-semibold leading-snug text-[#F5F5F5]">
                    {cert.title}
                  </h3>
                </div>
                <span className="mt-3 block font-mono text-[10px] text-[#8B95A5]">
                  {cert.subjectArea}
                </span>
              </button>
            );
          })}
        </div>

        {/* Complementary Credential Panel */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00D9FF]">
              <ShieldCheck className="h-4 w-4" />
              {activeCert.issuer} · {activeCert.subjectArea}
            </div>
            <h3 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]">
              {activeCert.title}
            </h3>
            <p className="mt-1 text-xs text-[#8B95A5]">
              Relevant skills: {activeCert.skills.join(" · ")} · Original
              certificate image not hosted.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              onClick={handlePrev}
              className="px-3 py-1.5 text-xs"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Credential
            </Button>
            <Button
              variant="secondary"
              onClick={handleNext}
              className="px-3 py-1.5 text-xs"
            >
              Next Credential
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (!selectedId) setSelectedId(activeCert.id);
                setViewerOpen(true);
              }}
              className="px-3 py-1.5 text-xs"
            >
              <Eye className="h-3.5 w-3.5" />
              Inspect Credential
            </Button>
            {selectedId ? (
              <Button
                variant="ghost"
                onClick={() => setSelectedId(null)}
                className="px-3 py-1.5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Full Gallery
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <CredentialViewer
        open={viewerOpen}
        cert={activeCert}
        onClose={() => setViewerOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </SectionShell>
  );
}
