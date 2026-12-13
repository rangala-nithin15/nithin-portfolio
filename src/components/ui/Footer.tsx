"use client";

import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#C0C7D1]/10 bg-[#050608] py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#8B95A5]">
        <div>
          <p className="font-[family-name:var(--font-space-grotesk)] font-semibold tracking-[0.18em] text-[#F5F5F5]">
            {PORTFOLIO_DATA.brand}
          </p>
          <p className="mt-1 text-[11px] text-[#8B95A5]">
            {PORTFOLIO_DATA.name} · {PORTFOLIO_DATA.location}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-sm border border-[#C0C7D1]/20 bg-[#0D1015] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C0C7D1] transition-colors hover:border-[#00D9FF]/50 hover:text-[#00D9FF] cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Back to Top
        </button>
      </div>
    </footer>
  );
}
