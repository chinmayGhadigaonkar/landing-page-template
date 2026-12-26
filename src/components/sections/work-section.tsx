"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { siteConfig, type WorkItem } from "@/content/site";
import { useInquiry } from "@/components/theme-provider";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function WorkSection() {
  const { openInquiry } = useInquiry();
  const items = siteConfig.work.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  const total = items.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const activeItem = items[activeIndex];
  const prevItem = items[prevIndex];
  const nextItem = items[nextIndex];

  const openCaseStudy = (item: WorkItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedWork(item);
  };

  const closeCaseStudy = () => {
    setSelectedWork(null);
  };

  useEffect(() => {
    if (!selectedWork) {
      if (lastTriggerRef.current) {
        lastTriggerRef.current.focus();
        lastTriggerRef.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeCaseStudy();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedWork]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white py-16 md:py-20"
    >
      {/* Minimal centered header matching reference rhythm */}
      <div className="px-6 text-center sm:px-10">
        <h2
          id="work-heading"
          className="mx-auto max-w-lg font-display text-2xl font-semibold leading-[1.2] tracking-tight text-balance text-neutral-900 sm:text-3xl"
        >
          {siteConfig.work.heading}
        </h2>
      </div>

      {/* Centered spotlight filmstrip gallery */}
      <div className="relative mt-10 px-4 sm:mt-12 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-4 md:gap-5">
          {/* Left receding preview (desktop) */}
          <button
            type="button"
            onClick={() => setActiveIndex(prevIndex)}
            aria-label={`Show previous project: ${prevItem.title}`}
            className="group relative hidden w-[26%] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100 opacity-75 transition-all duration-300 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] md:block"
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={prevItem.image}
                alt={prevItem.imageAlt}
                fill
                sizes="26vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-white/55 via-white/10 to-transparent"
              />
            </div>
          </button>

          {/* Center active spotlight card */}
          <div className="relative w-full max-w-[600px] shrink-0 md:w-[54%]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={(event) => openCaseStudy(activeItem, event.currentTarget)}
                  aria-label={`Open case study for ${activeItem.client}: ${activeItem.title}`}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-neutral-200/90 bg-neutral-950/5 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.38)] transition-shadow duration-300 hover:shadow-[0_28px_68px_-24px_rgba(15,23,42,0.46)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                    <Image
                      src={activeItem.image}
                      alt={activeItem.imageAlt}
                      fill
                      priority
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/90 text-neutral-800 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:border-[var(--primary-color)] group-hover:bg-[var(--primary-color)] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right receding preview (desktop) */}
          <button
            type="button"
            onClick={() => setActiveIndex(nextIndex)}
            aria-label={`Show next project: ${nextItem.title}`}
            className="group relative hidden w-[26%] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100 opacity-75 transition-all duration-300 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] md:block"
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={nextItem.image}
                alt={nextItem.imageAlt}
                fill
                sizes="26vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-l from-white/55 via-white/10 to-transparent"
              />
            </div>
          </button>
        </div>

        {/* Compact caption + minimal carousel controls */}
        <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
            <span className="font-display font-medium text-neutral-900">
              {activeItem.title}
            </span>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <span className="text-neutral-500">
              {activeItem.client} ({activeItem.category})
            </span>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <button
              type="button"
              onClick={(event) => openCaseStudy(activeItem, event.currentTarget)}
              className="cursor-pointer font-medium text-[var(--primary-color)] underline decoration-[var(--primary-color)]/30 underline-offset-4 transition-colors hover:decoration-[var(--primary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] rounded-sm"
            >
              View case study
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveIndex(prevIndex)}
              aria-label="Previous project"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose featured project">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Preview ${item.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-1 ${
                      isActive
                        ? "w-5 bg-[var(--primary-color)]"
                        : "w-1.5 bg-neutral-300 hover:bg-neutral-400"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex(nextIndex)}
              aria-label="Next project"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Preview Modal */}
      <AnimatePresence>
        {selectedWork && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeCaseStudy}
              aria-hidden="true"
              className="fixed inset-0 bg-neutral-950/50 backdrop-blur-[3px]"
            />

            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-neutral-200 bg-white shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-dotted border-neutral-300 bg-white/95 px-6 py-4 backdrop-blur-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--primary-color)] transition-colors duration-200"
                  />
                  <span className="font-mono text-xs font-medium text-neutral-900">
                    {selectedWork.client}
                  </span>
                  <span aria-hidden="true" className="text-neutral-300">
                    /
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500">
                    {selectedWork.category}
                  </span>
                  <span aria-hidden="true" className="text-neutral-300">
                    /
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-neutral-500">
                    {selectedWork.year}
                  </span>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeCaseStudy}
                  aria-label="Close case study preview"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="relative mb-7 aspect-[16/10] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                  <Image
                    src={selectedWork.image}
                    alt={selectedWork.imageAlt}
                    fill
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="mb-6 flex flex-col gap-4 border-b border-dotted border-neutral-300 pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3
                      id={titleId}
                      className="font-display text-2xl font-medium tracking-[-0.03em] text-neutral-900 sm:text-3xl"
                    >
                      {selectedWork.title}
                    </h3>
                    <p
                      id={descriptionId}
                      className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-[15px]"
                    >
                      {selectedWork.summary}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-[var(--primary-color)]/20 bg-[var(--primary-color)]/[0.06] px-4 py-3 text-left sm:text-right">
                    <div className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--primary-color)] tabular-nums">
                      {selectedWork.metricValue}
                    </div>
                    <div className="font-mono text-[11px] text-neutral-600">
                      {selectedWork.metricLabel}
                    </div>
                  </div>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                      Challenge
                    </h4>
                    <p className="text-sm leading-relaxed text-neutral-700">
                      {selectedWork.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                      Solution
                    </h4>
                    <p className="text-sm leading-relaxed text-neutral-700">
                      {selectedWork.solution}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-dotted border-neutral-300 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                      Scope &amp; Deliverables
                    </h4>
                    <ul className="flex flex-wrap gap-2">
                      {selectedWork.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700"
                        >
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                      Tech Stack
                    </h4>
                    <ul className="flex flex-wrap gap-2">
                      {selectedWork.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-[var(--primary-color)]/20 bg-white px-2.5 py-1 font-mono text-xs text-[var(--primary-color)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dotted border-neutral-300 pt-6">
                  <button
                    type="button"
                    onClick={closeCaseStudy}
                    className="cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
                  >
                    Close preview
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeCaseStudy();
                      openInquiry();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--primary-color)] px-4 py-2 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
                  >
                    Start a similar project
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
