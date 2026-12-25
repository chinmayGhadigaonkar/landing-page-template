"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { useInquiry } from "@/components/theme-provider";

/**
 * Floating centered top navigation bar with dotted vertical dividers
 * separating brand wordmark, anchor links with accent dot markers,
 * and primary inquiry CTA. Includes an accessible mobile drawer.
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
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 md:top-8">
      <div className="pointer-events-auto mx-auto max-w-3xl">
        <nav
          aria-label="Primary navigation"
          className="flex items-stretch justify-between rounded-lg border border-dotted border-neutral-300 bg-white/85 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md"
        >
          {/* Left compartment: brand wordmark */}
          <div className="flex items-center px-4 py-2.5 sm:px-5">
            <a
              href="#home"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-neutral-900 transition-colors hover:text-[var(--primary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 rounded-sm"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[var(--primary-color)] transition-transform duration-200 group-hover:scale-105"
              >
                <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1" fill="currentColor" />
                <rect x="9" y="1.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <rect x="1.5" y="9" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <rect x="9" y="9" width="5.5" height="5.5" rx="1" fill="currentColor" />
              </svg>
              <span>{siteConfig.brand.wordmark}</span>
            </a>
          </div>

          {/* Center compartment: desktop links */}
          <div className="hidden flex-1 items-center justify-center border-x border-dotted border-neutral-300 px-5 md:flex">
            <ul className="flex items-center gap-4">
              {siteConfig.nav.links.map((link, index) => (
                <li key={link.href} className="flex items-center gap-4">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-[var(--primary-color)] opacity-80"
                    />
                  )}
                  <a
                    href={link.href}
                    className="rounded-sm px-1 py-0.5 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right compartment: primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-2 border-l border-dotted border-neutral-300 px-3 py-2 sm:px-4 md:border-l-0">
            <button
              type="button"
              onClick={handleInquiryClick}
              className="hidden cursor-pointer items-center justify-center rounded-md bg-[var(--primary-color)] px-3.5 py-1.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[var(--tertiary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 md:inline-flex"
            >
              {siteConfig.nav.ctaLabel}
            </button>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 md:hidden"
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
              className="mt-2 overflow-hidden rounded-lg border border-dotted border-neutral-300 bg-white/95 p-3 shadow-[0_14px_40px_rgb(0,0,0,0.08)] backdrop-blur-md md:hidden"
            >
              <ul className="flex flex-col divide-y divide-dotted divide-neutral-200">
                {siteConfig.nav.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-2.5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] rounded-sm"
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
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-md bg-[var(--primary-color)] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[var(--tertiary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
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
