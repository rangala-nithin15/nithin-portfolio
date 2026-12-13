"use client";

import { useState } from "react";
import { Layers, Menu, X } from "lucide-react";
import { NAV_ITEMS, PORTFOLIO_DATA } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { AppearanceMenu } from "./AppearanceMenu";

interface NavbarProps {
  onOpenQuickView: () => void;
}

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar({ onOpenQuickView }: NavbarProps) {
  const activeId = useActiveSection(SECTION_IDS, "home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-3 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015]/92 px-3 py-2.5 shadow-lg sm:px-4 sm:py-3"
      >
        <a
          href="#home"
          className="flex shrink-0 items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.08em] text-[#F5F5F5] transition-colors hover:text-[#00D9FF] sm:gap-2.5 sm:text-sm sm:tracking-[0.18em]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[#00D9FF]"
          />
          {PORTFOLIO_DATA.brand}
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-sm px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? "bg-[#00D9FF]/10 text-[#00D9FF]"
                      : "text-[#8B95A5] hover:text-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <AppearanceMenu />

          <button
            type="button"
            onClick={onOpenQuickView}
            aria-label="Recruiter Quick-View"
            title="Recruiter Quick-View"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/20 sm:px-3 cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Recruiter Quick-View</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-sm border border-[#C0C7D1]/20 p-1.5 text-[#C0C7D1] transition-colors hover:border-[#00D9FF]/50 hover:text-[#F5F5F5] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-menu"
          className="mx-auto mt-2 max-w-7xl rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-4 shadow-xl lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-sm border px-3 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? "border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF]"
                        : "border-[#C0C7D1]/10 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/25 hover:text-[#F5F5F5]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuickView();
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[#00D9FF] transition-colors hover:bg-[#00D9FF]/20 cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Recruiter Quick-View</span>
          </button>
        </div>
      ) : null}
    </header>
  );
}
