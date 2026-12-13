"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, FileWarning, ShieldCheck, X } from "lucide-react";
import { CERTIFICATION_ITEMS, type CertificationItem } from "@/data/portfolio";
import { Button, LinkButton } from "./Button";

interface CredentialViewerProps {
  open: boolean;
  cert: CertificationItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function CredentialViewer({
  open,
  cert,
  onClose,
  onPrev,
  onNext,
}: CredentialViewerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const index = CERTIFICATION_ITEMS.findIndex((c) => c.id === cert.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/88 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="credential-viewer-title"
    >
      <div className="relative w-full max-w-xl rounded-sm border border-[#C0C7D1]/20 bg-[#0D1015] p-6 shadow-2xl">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close Viewer"
          className="absolute top-4 right-4 rounded-sm border border-[#C0C7D1]/20 p-1.5 text-[#8B95A5] transition-colors hover:border-[#00D9FF]/50 hover:text-[#F5F5F5] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
          <ShieldCheck className="h-4 w-4" />
          <span>
            Credential {index + 1} of {CERTIFICATION_ITEMS.length} · {cert.issuer}
          </span>
        </div>

        <h3
          id="credential-viewer-title"
          className="mt-2 pr-8 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]"
        >
          {cert.title}
        </h3>

        <div className="mt-4 grid gap-3 rounded-sm border border-[#C0C7D1]/12 bg-[#050608] p-4 text-xs sm:grid-cols-2">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
              Issuing Organization
            </span>
            <span className="mt-0.5 block font-medium text-[#F5F5F5]">
              {cert.issuer}
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
              Subject Area
            </span>
            <span className="mt-0.5 block font-medium text-[#F5F5F5]">
              {cert.subjectArea}
            </span>
          </div>
          {cert.date ? (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                Documented Year
              </span>
              <span className="mt-0.5 block font-medium text-[#C0C7D1]">
                {cert.date}
              </span>
            </div>
          ) : null}
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
              Relevant Skills
            </span>
            <span className="mt-0.5 block font-medium text-[#C0C7D1]">
              {cert.skills.join(" · ")}
            </span>
          </div>
        </div>

        {/* Honest Certificate Image & Verification Status */}
        <div className="mt-4 rounded-sm border border-[#C0C7D1]/15 bg-[#050608] p-4">
          <div className="flex items-start gap-3">
            <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
            <div className="text-xs leading-relaxed text-[#8B95A5]">
              <p className="font-medium text-[#F5F5F5]">
                Original certificate image not currently hosted
              </p>
              <p className="mt-1">
                This certification is verified from Rangala Nithin&apos;s resume
                record. An external verification URL and public certificate image
                are not currently hosted in this repository.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              onClick={onPrev}
              className="px-3 py-1.5 text-xs"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Credential
            </Button>
            <Button
              variant="secondary"
              onClick={onNext}
              className="px-3 py-1.5 text-xs"
            >
              Next Credential
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {cert.verificationUrl ? (
              <LinkButton
                variant="primary"
                href={cert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs"
              >
                Verify Credential
                <ExternalLink className="h-3.5 w-3.5" />
              </LinkButton>
            ) : null}
            <Button
              variant="primary"
              onClick={onClose}
              className="px-4 py-1.5 text-xs"
            >
              Close Viewer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
