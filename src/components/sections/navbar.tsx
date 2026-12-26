"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { useInquiry } from "@/components/theme-provider";

/**
 * Floating centered top navigation bar matching the live Aceternity reference:
 * - max-w-3xl, h-14, rounded-xl pure white surface with dotted vertical dividers
 * - Clean left wordmark, centered links with accent dots, double-ring gradient CTA
 */
export function Navbar() {
  const { openInquiry } = useInquiry();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleInquiryClick = () => {
    setMobileOpen(false);
    openInquiry();
  };

  return (
    <header className="pointer-events-none absolute inset-x-4 top-4 z-40 md:inset-x-0 md:top-8">
      <div className="pointer-events-auto mx-auto max-w-3xl">
        <nav
          aria-label="Primary navigation"
          className="flex h-14 items-stretch justify-between rounded-xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06]"
        >
          {/* Left compartment: clean brand wordmark */}
          <div className="flex items-center px-5 sm:px-6">
            <a
              href="#home"
              className="rounded-sm font-display text-base font-semibold tracking-tight text-neutral-800 transition-colors hover:text-[var(--primary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
            >
              {siteConfig.brand.wordmark}
            </a>
          </div>

          {/* Center compartment: desktop links separated by accent dots */}
          <div className="hidden flex-1 items-center justify-center border-x border-dotted border-neutral-300 px-6 md:flex">
            <ul className="flex items-center gap-4">
              {siteConfig.nav.links.map((link, index) => (
                <li key={link.href} className="flex items-center gap-4">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-[var(--primary-color)]"
                    />
                  )}
                  <a
                    href={link.href}
                    className="rounded-sm px-1 py-0.5 text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right compartment: double-ring gradient CTA + mobile menu toggle */}
          <div className="flex items-center gap-2 border-l border-dotted border-neutral-300 px-3 sm:px-3.5 md:border-l-0">
            <button
              type="button"
              onClick={handleInquiryClick}
              className="hidden cursor-pointer items-center justify-center rounded-xl bg-gradient-to-b from-[var(--tertiary-color)] to-[var(--primary-color)] px-4 py-2 font-display text-sm font-medium text-white shadow-[0px_0px_10px_0px_rgba(255,255,255,0.2)_inset] ring-1 ring-white/20 ring-inset ring-offset-2 ring-offset-[var(--primary-color)] transition-all duration-200 hover:shadow-[0px_0px_20px_0px_rgba(255,255,255,0.4)_inset] hover:ring-white/40 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] md:inline-flex"
            >
              {siteConfig.nav.ctaLabel}
            </button>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-950 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Accessible animated mobile drawer */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              role="region"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden rounded-xl bg-white/95 p-3 shadow-[0_14px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06] backdrop-blur-md md:hidden"
            >
              <ul className="flex flex-col divide-y divide-dotted divide-neutral-200">
                {siteConfig.nav.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-sm px-2.5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-950"
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--primary-color)]/70"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 border-t border-dotted border-neutral-200 pt-3">
                <button
                  type="button"
                  onClick={handleInquiryClick}
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-gradient-to-b from-[var(--tertiary-color)] to-[var(--primary-color)] px-4 py-2.5 font-display text-sm font-medium text-white shadow-[0px_0px_10px_0px_rgba(255,255,255,0.2)_inset] ring-1 ring-white/20 ring-inset ring-offset-2 ring-offset-[var(--primary-color)] active:scale-[0.98]"
                >
                  {siteConfig.nav.ctaLabel}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
