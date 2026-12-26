"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { siteConfig, type ClientMark } from "@/content/site";
import { HighlightPhrase } from "@/components/architectural-frame";
import { useInquiry } from "@/components/theme-provider";

function ClientGlyph({ id }: { id: ClientMark["id"] }) {
  switch (id) {
    case "kestrel":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-4 shrink-0"
        >
          <path
            d="M4 17.5L12 5.5L20 17.5H15.8L12 11.4L8.2 17.5H4Z"
            fill="currentColor"
          />
          <circle cx="12" cy="18.25" r="1.75" fill="currentColor" opacity="0.55" />
        </svg>
      );
    case "boreal":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-4 shrink-0"
        >
          <path
            d="M12 3.5L20.5 9.2L12 14.9L3.5 9.2L12 3.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M5.2 14.4L12 19L18.8 14.4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
        </svg>
      );
    case "cairn":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-4 shrink-0"
        >
          <rect x="6.5" y="4" width="11" height="4" rx="2" fill="currentColor" opacity="0.45" />
          <rect x="4" y="10" width="16" height="4" rx="2" fill="currentColor" opacity="0.72" />
          <rect x="7" y="16" width="10" height="4" rx="2" fill="currentColor" />
        </svg>
      );
    case "sable":
    default:
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-4 shrink-0"
        >
          <rect
            x="4"
            y="4"
            width="10.5"
            height="10.5"
            rx="2.5"
            fill="currentColor"
            opacity="0.85"
          />
          <rect
            x="9.5"
            y="9.5"
            width="10.5"
            height="10.5"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
  }
}

/**
 * Pixel-faithful Hero matching the live Aceternity reference:
 * - Vivid alpine mountain backdrop (h-[480px]) with sharp vertical fade into white
 * - pt-32 md:pt-40 rhythm, 36px Geist SemiBold neutral-700 headline
 * - Razor-sharp inline HighlightPhrase block flush on line 2
 * - Exact primary double-ring gradient button with RIGHT-aligned avatar chip
 * - Clean secondary white button (no extra arrow icon)
 * - Sentence-case heading + 4-column nested bevel-ring client logo tiles
 */
export function HeroSection() {
  const { openInquiry } = useInquiry();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : 72]
  );
  const parallaxScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, shouldReduceMotion ? 1 : 1.04]
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-white pt-32 pb-12 md:pt-40 md:pb-14"
    >
      {/* Alpine mountain backdrop — vivid top peaks dissolving cleanly into pure white right behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[420px] w-full max-w-[calc(100%-2px)] overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 28%, transparent 68%)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 28%, transparent 68%)",
        }}
      >
        <motion.div
          style={{ y: parallaxY, scale: parallaxScale }}
          className="h-full w-full will-change-transform"
        >
          <img
            src={siteConfig.hero.imageSrc}
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-[center_12%] contrast-[1.03] saturate-[1.08]"
          />
        </motion.div>

        {/* Soft bottom mist veil keeping the h1 razor-sharp while preserving top peaks */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 28%, rgba(255,255,255,0.88) 54%, #ffffff 74%)",
          }}
        />
      </div>

      {/* Hero foreground stack */}
      <div className="relative z-10 flex flex-col items-center gap-4 px-4 text-center md:px-8">
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[40ch] font-display text-2xl font-semibold leading-snug tracking-tight text-balance text-neutral-700 md:max-w-[45ch] md:text-4xl"
        >
          {siteConfig.hero.headlinePrefix}
          <br />
          <HighlightPhrase className="px-1">{siteConfig.hero.headlineHighlight}</HighlightPhrase>{" "}
          {siteConfig.hero.headlineSuffix}
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 max-w-[56ch] text-pretty text-base leading-relaxed text-[var(--foreground-color)]"
        >
          {siteConfig.hero.subheading}
        </motion.p>

        {/* Dual hero CTAs matching exact live demo classes */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 flex flex-col items-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={() => openInquiry()}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[var(--tertiary-color)] to-[var(--primary-color)] py-2 pl-4 pr-2 font-display text-sm font-medium text-white shadow-[0px_0px_10px_0px_rgba(255,255,255,0.2)_inset] ring-1 ring-white/20 ring-inset ring-offset-2 ring-offset-[var(--primary-color)] transition-all duration-200 hover:shadow-[0px_0px_20px_0px_rgba(255,255,255,0.4)_inset] hover:ring-white/40 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
          >
            <span>{siteConfig.hero.primaryCta}</span>
            <span
              aria-hidden="true"
              className="flex size-6 items-center justify-center rounded-md bg-neutral-900 text-[11px] font-semibold text-white shadow-md shadow-black/15 ring-1 ring-white"
            >
              {siteConfig.brand.contactName.slice(0, 1)}
            </span>
          </button>

          <a
            href="#work"
            className="flex items-center justify-center rounded-xl bg-white px-4 py-2 font-display text-sm font-medium text-black shadow-sm shadow-black/10 ring-1 ring-black/10 transition-all duration-200 hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
          >
            {siteConfig.hero.secondaryCta}
          </a>
        </motion.div>

        {/* Client logo row matching exact nested bevel icon tiles */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex w-full flex-col items-center gap-5 md:mt-14"
        >
          <p className="max-w-44 text-center font-display text-sm font-medium leading-snug text-neutral-800">
            {siteConfig.clientsLabel}
          </p>

          <ul className="grid grid-cols-2 items-center justify-center gap-6 sm:grid-cols-4 md:gap-10">
            {siteConfig.clients.map((client) => (
              <li key={client.id}>
                <div className="group flex cursor-default items-center gap-2.5 transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]">
                  <span className="relative flex aspect-square size-8 shrink-0 items-center justify-center rounded-sm bg-neutral-200/90 text-neutral-800 ring-1 ring-white ring-inset ring-offset-2 ring-offset-neutral-200 transition-all duration-200 group-hover:bg-white group-hover:text-[var(--primary-color)] group-hover:shadow-sm">
                    <ClientGlyph id={client.id} />
                  </span>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-sm font-medium leading-tight text-[var(--foreground-color)]">
                      {client.name}
                    </span>
                    <span className="text-xs leading-tight text-neutral-400">
                      {client.category}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
