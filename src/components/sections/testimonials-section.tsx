"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Quote } from "lucide-react";
import { siteConfig } from "@/content/site";

export function SpotlightSection() {
  const { featured, supporting } = siteConfig.spotlight;

  return (
    <section
      id="spotlight"
      aria-label="Client spotlight"
      className="relative scroll-mt-24 border-b border-dotted border-neutral-300/80 bg-white/80"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Prominent Featured Quote */}
        <motion.figure
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between border-b border-dotted border-neutral-300/80 p-8 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-12"
        >
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary-color)] text-white transition-colors duration-200"
              >
                <Quote className="h-4 w-4 fill-current" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                Client spotlight
              </span>
            </div>

            <blockquote className="font-display text-2xl font-medium leading-[1.3] tracking-[-0.025em] text-neutral-900 sm:text-[1.85rem] lg:text-[2rem]">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
          </div>

          <figcaption className="mt-10 flex items-center gap-4 border-t border-dotted border-neutral-300/80 pt-6">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-sm font-semibold tracking-tight text-white shadow-sm"
              style={{ backgroundColor: featured.avatarBg }}
            >
              {featured.initials}
            </div>
            <div>
              <div className="font-display text-base font-medium text-neutral-900">
                {featured.author}
              </div>
              <div className="text-sm text-neutral-500">
                {featured.role}, {featured.company}
              </div>
            </div>
          </figcaption>
        </motion.figure>

        {/* Supporting Client Quotes in Architectural Hairline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-5">
          {supporting.map((item, index) => {
            const isRight = index % 2 === 1;
            const isBottom = index >= 2;

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`flex flex-col justify-between border-dotted border-neutral-300/80 p-6 transition-colors duration-200 hover:bg-neutral-50/70 ${
                  !isBottom ? "border-b" : "border-b sm:border-b-0"
                } ${
                  index === supporting.length - 1 ? "border-b-0" : ""
                } ${isRight ? "sm:border-l" : ""}`}
              >
                <blockquote className="text-sm leading-relaxed text-neutral-700">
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
                    <div className="truncate text-sm font-medium text-neutral-900">
                      {item.author}
                    </div>
                    <div className="truncate text-xs text-neutral-500">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WallSection() {
  const { items } = siteConfig.wall;

  return (
    <section
      id="wall"
      aria-labelledby="wall-heading"
      className="relative scroll-mt-24 border-b border-dotted border-neutral-300/80 bg-neutral-50/60"
    >
      <div className="flex flex-col items-start justify-between gap-2 border-b border-dotted border-neutral-300/80 px-6 py-8 sm:flex-row sm:items-center sm:px-10">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--primary-color)] transition-colors duration-200"
          />
          <h2
            id="wall-heading"
            className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-600"
          >
            From the teams we build with
          </h2>
        </div>
        <span className="font-mono text-[11px] text-neutral-500">
          {items.length} recent notes
        </span>
      </div>

      {/* Multi-card Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.35,
              delay: (index % 3) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`flex flex-col justify-between border-b border-dotted border-neutral-300/80 bg-white/85 p-6 transition-colors duration-200 hover:bg-white ${
              index % 2 === 1 ? "sm:border-l lg:border-l-0" : ""
            } ${index % 3 !== 0 ? "lg:border-l" : ""}`}
          >
            <blockquote className="text-[15px] leading-relaxed text-neutral-800">
              &ldquo;{item.quote}&rdquo;
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-dotted border-neutral-200 pt-4">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-xs font-semibold tracking-tight text-white shadow-sm"
                style={{ backgroundColor: item.avatarBg }}
              >
                {item.initials}
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-neutral-900">
                  {item.author}
                </div>
                <div className="truncate text-xs text-neutral-500">
                  {item.role} &middot; {item.company}
                </div>
              </div>
            </figcaption>
          </motion.figure>
        ))}

        {/* Balanced closing architectural tile for the 3-column grid */}
        <div className="hatch-pattern flex flex-col items-start justify-between border-b border-dotted border-neutral-300/80 p-6 sm:border-l lg:border-l">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-300/80 bg-white/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-600">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--primary-color)]"
            />
            {siteConfig.brand.wordmark}
          </div>

          <div className="mt-6 w-full rounded-xl border border-neutral-200/90 bg-white/95 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <p className="font-display text-sm font-medium text-neutral-900">
              Building something worth shipping?
            </p>
            <a
              href="#contact"
              className="mt-2 inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--primary-color)] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:underline"
            >
              Start a conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
