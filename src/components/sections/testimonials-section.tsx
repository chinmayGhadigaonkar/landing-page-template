"use client";

import { motion } from "motion/react";
import { siteConfig } from "@/content/site";

export function SpotlightSection() {
  const { featured, supporting } = siteConfig.spotlight;
  const leftQuotes = supporting.slice(0, 2);
  const rightQuotes = supporting.slice(2, 4);

  return (
    <section
      id="spotlight"
      aria-label="Client spotlight"
      className="relative scroll-mt-24 bg-white px-2 pt-8 pb-2 sm:px-3"
    >
      <div className="grid grid-cols-1 items-stretch gap-2 lg:grid-cols-3">
        {/* Left stacked supporting cards */}
        <div className="flex flex-col gap-2">
          {leftQuotes.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col justify-between rounded-xl bg-white p-6 ring-1 ring-black/[0.08] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-black/15 active:scale-[0.99]"
            >
              <blockquote className="text-[14px] leading-relaxed text-neutral-800">
                {item.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-semibold tracking-tight text-white shadow-xs"
                  style={{ backgroundColor: item.avatarBg }}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-neutral-900">
                    {item.author}
                  </div>
                  <div className="truncate text-[11px] text-neutral-500">
                    {item.role} at {item.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Center solid accent gradient featured card (exact reference Orbit Inference match) */}
        <motion.figure
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundImage:
              "linear-gradient(to bottom, var(--tertiary-color), var(--primary-color))",
          }}
          className="relative z-10 flex flex-col justify-between rounded-xl p-7 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_18px_40px_-20px_rgba(15,23,42,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_24px_50px_-20px_rgba(15,23,42,0.52)] active:scale-[0.99] sm:p-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="flex h-4 w-4 items-center justify-center rounded bg-white/20 text-[10px] font-bold"
              >
                {featured.company.slice(0, 1)}
              </span>
              {featured.company}
            </div>

            <blockquote className="mt-8 font-display text-[17px] font-medium leading-[1.6] tracking-[-0.01em] text-white/95 sm:text-[18px]">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
          </div>

          <figcaption className="mt-10 flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 font-display text-xs font-semibold tracking-tight text-white ring-1 ring-white/35"
            >
              {featured.initials}
            </div>
            <div>
              <div className="font-display text-sm font-medium text-white">
                {featured.author}
              </div>
              <div className="text-[11px] text-white/75">
                {featured.role} at {featured.company}
              </div>
            </div>
          </figcaption>
        </motion.figure>

        {/* Right stacked supporting cards */}
        <div className="flex flex-col gap-2">
          {rightQuotes.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (index + 2) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col justify-between rounded-xl bg-white p-6 ring-1 ring-black/[0.08] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-black/15 active:scale-[0.99]"
            >
              <blockquote className="text-[14px] leading-relaxed text-neutral-800">
                {item.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-semibold tracking-tight text-white shadow-xs"
                  style={{ backgroundColor: item.avatarBg }}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-neutral-900">
                    {item.author}
                  </div>
                  <div className="truncate text-[11px] text-neutral-500">
                    {item.role} at {item.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WallSection() {
  const items = siteConfig.wall.items.slice(0, 4);

  return (
    <section
      id="wall"
      aria-label="Client notes"
      className="relative scroll-mt-24 bg-white px-2 pb-10 sm:px-3"
    >
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {items.map((item, index) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.35,
              delay: (index % 2) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between rounded-xl bg-white p-6 ring-1 ring-black/[0.08] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-black/15 active:scale-[0.99]"
          >
            <blockquote className="text-[14px] leading-relaxed text-neutral-800">
              &ldquo;{item.quote}&rdquo;
            </blockquote>

            <figcaption className="mt-5 flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-semibold tracking-tight text-white shadow-xs"
                style={{ backgroundColor: item.avatarBg }}
              >
                {item.initials}
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-neutral-900">
                  {item.author}
                </div>
                <div className="truncate text-[11px] text-neutral-500">
                  {item.role} at {item.company}
                </div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
