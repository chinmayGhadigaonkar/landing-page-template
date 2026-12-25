"use client";

import React, { useEffect, useState } from "react";
import { ACCENT_PRESETS, DISPLAY_FONTS, useTheme } from "@/components/theme-provider";

const TRACKED_SECTIONS: { id: string; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "spotlight", label: "Work" },
  { id: "wall", label: "Work" },
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "faqs", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

export function FloatingThemeSwitcher() {
  const { displayFont, accent, cycleDisplayFont, cycleAccent } = useTheme();
  const [activeLabel, setActiveLabel] = useState("Home");

  useEffect(() => {
    const elements = TRACKED_SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const sectionLabelMap = new Map(TRACKED_SECTIONS.map((s) => [s.id, s.label]));
    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size === 0) return;

        let bestId: string | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          const nextLabel = sectionLabelMap.get(bestId);
          if (nextLabel) setActiveLabel(nextLabel);
        }
      },
      {
        rootMargin: "-25% 0px -35% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const currentFont = DISPLAY_FONTS[displayFont];
  const currentAccent = ACCENT_PRESETS[accent];

  return (
    <div
      role="region"
      aria-label="Theme switcher and current section indicator"
      className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-4 pointer-events-none"
    >
      <div className="pointer-events-auto inline-flex items-center rounded-full border border-white/10 bg-[#171717]/95 p-1 text-xs font-medium text-neutral-200 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={cycleDisplayFont}
          aria-label={`Display font: ${currentFont.label}. Click to switch font.`}
          className="cursor-pointer rounded-full px-3 py-1.5 font-display text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
        >
          {currentFont.shortLabel}
        </button>

        <span aria-hidden="true" className="h-3.5 w-px bg-white/15" />

        <span
          aria-live="polite"
          className="min-w-[4.5rem] px-3 py-1.5 text-center text-neutral-400"
        >
          {activeLabel}
        </span>

        <span aria-hidden="true" className="h-3.5 w-px bg-white/15" />

        <button
          type="button"
          onClick={cycleAccent}
          aria-label={`Accent color: ${currentAccent.label}. Click to switch accent palette.`}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full ring-1 ring-white/30 transition-colors duration-200"
            style={{ backgroundColor: currentAccent.primary }}
          />
          <span>{currentAccent.label}</span>
        </button>
      </div>
    </div>
  );
}
