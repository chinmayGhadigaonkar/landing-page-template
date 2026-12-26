"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { siteConfig, type ClientMark } from "@/content/site";
import { HighlightPhrase } from "@/components/architectural-frame";
import { useInquiry } from "@/components/theme-provider";

function ClientGlyph({ id }: { id: ClientMark["id"] }) {
  switch (id) {
    case "kestrel":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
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
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M12 3.5L20.5 9.2L12 14.9L3.5 9.2L12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M5.2 14.4L12 19L18.8 14.4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
        </svg>
      );
    case "cairn":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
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
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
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
            strokeWidth="1.9"
          />
        </svg>
      );
  }
}

/**
 * Full-bleed alpine Hero with subtle scroll-linked parallax, seamless bottom
 * fade into the neutral page surface, centered editorial headline featuring
 * the accent HighlightPhrase, dual CTAs, and 4-item monochrome client marks.
 */
export function HeroSection() {
  const { openInquiry } = useInquiry();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 84]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, shouldReduceMotion ? 1 : 1.05]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--surface-color)]"
    >
      {/* Parallax alpine background artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden sm:h-[620px] md:h-[680px]"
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
            className="h-full w-full object-cover object-center opacity-80"
          />
        </motion.div>

        {/* Soft vertical wash ensuring headline legibility and seamless fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/45 to-[var(--surface-color)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--surface-color)] via-[var(--surface-color)]/90 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.68)_0%,rgba(255,255,255,0.22)_58%,transparent_85%)]" />
      </div>

      {/* Hero foreground content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 pb-10 pt-28 text-center sm:px-8 sm:pt-32 md:pb-12 md:pt-36">
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl font-display text-2xl font-semibold leading-[1.18] tracking-tight text-neutral-800 text-balance sm:text-3xl md:text-[2.6rem]"
        >
          {siteConfig.hero.headlinePrefix}{" "}
          <HighlightPhrase className="mx-0.5 align-baseline">
            {siteConfig.hero.headlineHighlight}
          </HighlightPhrase>{" "}
          {siteConfig.hero.headlineSuffix}
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base"
        >
          {siteConfig.hero.subheading}
        </motion.p>

        {/* Dual hero CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={() => openInquiry()}
            className="btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2.5 px-5 py-2.5 font-display text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 sm:w-auto"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/20 text-[11px] font-semibold tracking-tight text-white ring-1 ring-white/30"
            >
              {siteConfig.brand.contactName.slice(0, 1)}
            </span>
            <span>{siteConfig.hero.primaryCta}</span>
          </button>

          <a
            href="#work"
            className="btn-secondary inline-flex w-full items-center justify-center gap-1.5 px-5 py-2.5 font-display text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 sm:w-auto"
          >
            <span>{siteConfig.hero.secondaryCta}</span>
            <ArrowDownRight className="h-4 w-4 text-neutral-500" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Client logo / mark row with icon tiles matching reference */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 pt-6 md:mt-14"
        >
          <p className="mx-auto max-w-[20ch] text-xs font-medium leading-snug text-neutral-700">
            {siteConfig.clientsLabel}
          </p>

          <ul className="mx-auto mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {siteConfig.clients.map((client) => (
              <li key={client.id}>
                <div className="group flex cursor-default items-center gap-2.5 rounded-xl px-1.5 py-1 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-50 text-neutral-700 ring-1 ring-black/8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 group-hover:bg-white group-hover:text-[var(--primary-color)] group-hover:ring-[var(--primary-color)]/25 group-hover:shadow-sm">
                    <ClientGlyph id={client.id} />
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="font-display text-sm font-medium leading-tight tracking-tight text-neutral-800 transition-colors group-hover:text-neutral-950">
                      {client.name}
                    </span>
                    <span className="text-[11px] leading-tight text-neutral-500">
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
