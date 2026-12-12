import type { ReactNode } from "react";
import { Eyebrow, SectionHeading } from "./Typography";

interface SectionShellProps {
  id: string;
  eyebrow: string;
  title: string;
  phaseBadge?: string;
  children: ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  eyebrow,
  title,
  phaseBadge,
  children,
  className = "",
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-[#C0C7D1]/10 py-20 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow className="mb-2">{eyebrow}</Eyebrow>
            <SectionHeading>{title}</SectionHeading>
          </div>
          {phaseBadge ? (
            <span className="rounded-sm border border-[#C0C7D1]/20 bg-[#0D1015] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B95A5]">
              {phaseBadge}
            </span>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
