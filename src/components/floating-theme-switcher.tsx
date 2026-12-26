"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ACCENT_PRESETS,
  DISPLAY_FONTS,
  useTheme,
} from "@/components/theme-provider";

const SECTION_LABELS: Array<{ id: string; label: string }> = [
  { id: "home", label: "Home" },
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "spotlight", label: "Spotlight" },
  { id: "wall", label: "Spotlight" },
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "faqs", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

export function FloatingThemeSwitcher() {
  const { displayFont, accent, cycleDisplayFont, cycleAccent } = useTheme();
  const [activeLabel, setActiveLabel] = useState("Home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const elements = SECTION_LABELS.map(({ id }) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const labelById = new Map(SECTION_LABELS.map((s) => [s.id, s.label]));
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

        let bestId: string | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          const next = labelById.get(bestId);
          if (next) setActiveLabel(next);
        }
      },
      {
        rootMargin: "-20% 0px -35% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentFont = DISPLAY_FONTS[displayFont];
  const currentAccent = ACCENT_PRESETS[accent];
  const radius = 6.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  return (
    <>
      {/* Signature frosted bottom progressive fade matching reference */}
      <div
        aria-hidden="true"
        className="bottom-blur-mask pointer-events-none fixed inset-x-0 bottom-0 z-40 mx-auto h-20 w-full max-w-[calc(72rem-4px)]"
      />

      <aside
        aria-label="Theme and section switcher"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:bottom-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.2 }}
          className="pointer-events-auto inline-flex items-center divide-x divide-dotted divide-white/20 rounded-full border border-white/10 bg-[#171717]/95 p-1 text-xs font-medium text-neutral-200 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.55)] backdrop-blur-md"
        >
          {/* Font switcher */}
          <button
            type="button"
            onClick={cycleDisplayFont}
            title={`Switch display font (current: ${currentFont.label})`}
            aria-label={`Display font: ${currentFont.label}. Click to cycle font.`}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-l-full px-3.5 py-1.5 text-neutral-100 transition-all duration-150 hover:bg-white/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span className="font-display tracking-tight">
              {currentFont.shortLabel}
            </span>
          </button>

          {/* Active section indicator with live circular progress ring */}
          <div
            aria-live="polite"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-neutral-200"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="-rotate-90 shrink-0"
            >
              <circle
                cx="8"
                cy="8"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1.5"
              />
              <circle
                cx="8"
                cy="8"
                r={radius}
                fill="none"
                stroke={currentAccent.primary}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <span className="min-w-[3.5rem] text-left font-medium tracking-tight text-white">
              {activeLabel}
            </span>
          </div>

          {/* Accent color cycler */}
          <button
            type="button"
            onClick={cycleAccent}
            title={`Switch accent color (current: ${currentAccent.label})`}
            aria-label={`Accent color: ${currentAccent.label}. Click to cycle preset.`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-r-full px-3.5 py-1.5 text-neutral-100 transition-all duration-150 hover:bg-white/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full ring-2 ring-white/25 transition-colors duration-200"
              style={{ backgroundColor: currentAccent.primary }}
            />
            <span>Brand</span>
          </button>
        </motion.div>
      </aside>
    </>
  );
}
