import type { ReactNode } from "react";
import { Eyebrow, SectionHeading } from "./Typography";

interface SectionShellProps {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-[#C0C7D1]/10 py-20 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <Eyebrow className="mb-2">{eyebrow}</Eyebrow>
          <SectionHeading>{title}</SectionHeading>
        </div>
        {children}
      </div>
    </section>
  );
}
