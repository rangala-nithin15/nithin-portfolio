"use client";

import { useEffect } from "react";
import { ExternalLink, FileWarning, Layers, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Button, LinkButton } from "./Button";

interface ResumeNoticeModalProps {
  open: boolean;
  onClose: () => void;
  onOpenQuickView: () => void;
}

export function ResumeNoticeModal({
  open,
  onClose,
  onOpenQuickView,
}: ResumeNoticeModalProps) {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-notice-title"
    >
      <div className="relative w-full max-w-lg rounded-sm border border-[#C0C7D1]/20 bg-[#0D1015] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume notice"
          className="absolute top-4 right-4 rounded-sm p-1.5 text-[#8B95A5] transition-colors hover:bg-[#C0C7D1]/10 hover:text-[#F5F5F5]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#00D9FF]">
            <FileWarning className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
              Asset Status
            </p>
            <h3
              id="resume-notice-title"
              className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]"
            >
              {PORTFOLIO_DATA.resumeAvailability.noticeTitle}
            </h3>
          </div>
        </div>

        <p className="mb-6 text-sm leading-relaxed text-[#8B95A5]">
          {PORTFOLIO_DATA.resumeAvailability.noticeDescription}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            onClick={() => {
              onClose();
              onOpenQuickView();
            }}
          >
            <Layers className="h-4 w-4" />
            Open Recruiter Quick-View
          </Button>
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
    </div>
  );
}
