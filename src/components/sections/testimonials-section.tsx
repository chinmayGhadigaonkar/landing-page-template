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
      className="relative scroll-mt-24 border-b border-dotted border-neutral-300/80 bg-white px-5 py-12 sm:px-8 lg:px-0 lg:py-10"
    >
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-0">
        {/* Left stacked supporting quotes */}
        <div className="flex flex-col divide-y divide-dotted divide-neutral-300/80 lg:border-r lg:border-dotted lg:border-neutral-300/80">
          {leftQuotes.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col justify-between p-5 sm:p-7"
            >
              <blockquote className="text-[14px] leading-relaxed text-neutral-700">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-semibold tracking-tight text-white"
                  style={{ backgroundColor: item.avatarBg }}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-neutral-900">
                    {item.author}
                  </div>
                  <div className="truncate text-[11px] text-neutral-500">
                    {item.role}, {item.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Center elevated accent featured quote (matching reference Orbit Inference card) */}
        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center justify-between rounded-2xl bg-[var(--primary-color)] px-7 py-10 text-center text-white shadow-[0_24px_55px_-22px_rgba(15,23,42,0.45)] transition-colors duration-200 lg:-my-5 lg:px-8 lg:py-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-white"
            />
            {featured.company}
          </div>

          <blockquote className="my-8 max-w-[26ch] font-display text-lg font-medium leading-[1.42] tracking-[-0.015em] text-white sm:text-xl">
            &ldquo;{featured.quote}&rdquo;
          </blockquote>

          <figcaption className="flex flex-col items-center gap-2.5">
            <div
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/30 bg-white/15 font-display text-xs font-semibold tracking-tight text-white"
            >
              {featured.initials}
            </div>
            <div>
              <div className="font-display text-sm font-medium text-white">
                {featured.author}
              </div>
              <div className="text-[11px] text-white/75">
                {featured.role}, {featured.company}
              </div>
            </div>
          </figcaption>
        </motion.figure>

        {/* Right stacked supporting quotes */}
        <div className="flex flex-col divide-y divide-dotted divide-neutral-300/80 lg:border-l lg:border-dotted lg:border-neutral-300/80">
          {rightQuotes.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (index + 2) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col justify-between p-5 sm:p-7"
            >
              <blockquote className="text-[14px] leading-relaxed text-neutral-700">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-semibold tracking-tight text-white"
                  style={{ backgroundColor: item.avatarBg }}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-neutral-900">
                    {item.author}
                  </div>
                  <div className="truncate text-[11px] text-neutral-500">
                    {item.role}, {item.company}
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
      className="relative scroll-mt-24 bg-white"
    >
      {/* Clean 2x2 balanced architectural grid matching reference */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {items.map((item, index) => {
          const isRight = index % 2 === 1;
          const isTop = index < 2;

          return (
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
              className={`flex flex-col justify-between border-dotted border-neutral-300/80 p-6 sm:p-8 ${
                isTop ? "border-b" : "border-b md:border-b-0"
              } ${index === items.length - 1 ? "border-b-0" : ""} ${
                isRight ? "md:border-l" : ""
              }`}
            >
              <blockquote className="text-[14px] leading-relaxed text-neutral-700">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-5 flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-semibold tracking-tight text-white"
                  style={{ backgroundColor: item.avatarBg }}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-neutral-900">
                    {item.author}
                  </div>
                  <div className="truncate text-[11px] text-neutral-500">
                    {item.role}, {item.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
}
