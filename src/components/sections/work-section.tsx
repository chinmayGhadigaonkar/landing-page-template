"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { siteConfig, type WorkItem } from "@/content/site";
import { useInquiry } from "@/components/theme-provider";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function WorkSection() {
  const { openInquiry } = useInquiry();
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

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
      className="relative scroll-mt-24 border-b border-dotted border-neutral-300/80 bg-white/80"
    >
      {/* Section Header */}
      <div className="px-6 py-16 text-center sm:px-10 md:py-20">
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-dotted border-neutral-300 bg-neutral-50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--primary-color)] transition-colors duration-200"
          />
          Selected work
        </div>
        <h2
          id="work-heading"
          className="mx-auto max-w-2xl font-display text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-neutral-900 sm:text-4xl md:text-[2.65rem]"
        >
          {siteConfig.work.heading}
        </h2>
      </div>

      {/* 2-Column Showcase Grid */}
      <div className="grid grid-cols-1 border-t border-dotted border-neutral-300/80 md:grid-cols-2">
        {siteConfig.work.items.map((item, index) => {
          const isRightCol = index % 2 === 1;
          const isTopRow = index < 2;

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`border-dotted border-neutral-300/80 ${
                isTopRow ? "border-b" : "border-b md:border-b-0"
              } ${
                index === siteConfig.work.items.length - 1 ? "border-b-0" : ""
              } ${isRightCol ? "md:border-l" : ""}`}
            >
              <button
                type="button"
                onClick={(event) => openCaseStudy(item, event.currentTarget)}
                aria-label={`Open case study for ${item.client}: ${item.title}`}
                className="group flex h-full w-full flex-col p-6 text-left transition-colors duration-200 hover:bg-neutral-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary-color)] sm:p-8"
              >
                {/* Preview Frame */}
                <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  {/* Subtle top-right open indicator */}
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/90 text-neutral-800 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:border-[var(--primary-color)] group-hover:bg-[var(--primary-color)] group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* Metadata Row */}
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium text-neutral-900">
                      {item.client}
                    </span>
                    <span aria-hidden="true" className="text-neutral-300">
                      /
                    </span>
                    <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 transition-colors duration-200 group-hover:border-[var(--primary-color)]/30 group-hover:text-[var(--primary-color)]">
                      {item.category}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-neutral-500">
                    {item.year}
                  </span>
                </div>

                {/* Title & Summary */}
                <h3 className="mb-2 font-display text-xl font-medium tracking-[-0.02em] text-neutral-900 transition-colors duration-200 group-hover:text-[var(--primary-color)] sm:text-[1.35rem]">
                  {item.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-neutral-600">
                  {item.summary}
                </p>

                {/* Outcome Footer */}
                <div className="mt-auto flex items-center justify-between border-t border-dotted border-neutral-300/80 pt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--primary-color)] tabular-nums transition-colors duration-200">
                      {item.metricValue}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {item.metricLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-neutral-500 transition-colors duration-200 group-hover:text-neutral-900">
                    View case study
                  </span>
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>

      {/* Case Study Preview Modal */}
      <AnimatePresence>
        {selectedWork && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeCaseStudy}
              aria-hidden="true"
              className="fixed inset-0 bg-neutral-950/50 backdrop-blur-[3px]"
            />

            {/* Dialog Panel */}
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
              {/* Modal Top Bar */}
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
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8">
                {/* Large Image Preview */}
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

                {/* Title + Metric Banner */}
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

                {/* Challenge & Solution */}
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

                {/* Scope / Deliverables & Stack */}
                <div className="grid grid-cols-1 gap-6 border-t border-dotted border-neutral-300 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                      Scope & Deliverables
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

                {/* Modal Footer Actions */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dotted border-neutral-300 pt-6">
                  <button
                    type="button"
                    onClick={closeCaseStudy}
                    className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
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
