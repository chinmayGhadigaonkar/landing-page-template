"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, MessageCircle, Plus } from "lucide-react";
import { useInquiry } from "@/components/theme-provider";
import { useCopyEmail } from "@/components/toast-provider";
import { siteConfig } from "@/content/site";

export function FaqSection() {
  const { faqs, brand } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(faqs.items[0]?.id ?? null);
  const { openInquiry } = useInquiry();
  const { copyEmail, copied } = useCopyEmail(brand.email);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faqs"
      className="scroll-mt-20 px-5 py-20 sm:px-8 md:px-10 md:py-24"
    >
      <div className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
        <h2 className="font-display text-3xl font-semibold leading-[1.22] tracking-tight text-balance text-neutral-900 sm:text-4xl">
          {faqs.heading}
        </h2>
      </div>

      <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-dotted border-neutral-300/90 bg-white shadow-[0_8px_30px_-22px_rgba(0,0,0,0.1)]">
        {faqs.items.map((item, index) => {
          const isOpen = openId === item.id;
          const triggerId = `${item.id}-trigger`;
          const panelId = `${item.id}-panel`;

          return (
            <div
              key={item.id}
              className={
                index > 0
                  ? "border-t border-dotted border-neutral-300/80"
                  : ""
              }
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-neutral-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary-color)] sm:px-7 sm:py-5.5"
              >
                <span className="font-display text-base font-medium tracking-tight text-neutral-900 sm:text-[17px]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                    isOpen
                      ? "rotate-45 border-[var(--primary-color)] bg-[var(--primary-color)] text-white"
                      : "border-neutral-200 bg-neutral-50 text-neutral-500 group-hover:border-neutral-300 group-hover:text-neutral-800"
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 pr-12 text-sm leading-relaxed text-neutral-600 sm:px-7 sm:pb-6 sm:pr-16 sm:text-[15px]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Bottom prompt row */}
      <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-1.5 gap-y-2 text-center text-sm text-neutral-500">
        <span>{faqs.promptPrefix}</span>
        <button
          type="button"
          onClick={() => openInquiry()}
          className="inline-flex cursor-pointer items-center gap-1 font-medium text-[var(--primary-color)] underline decoration-[var(--primary-color)]/30 underline-offset-4 transition-colors hover:text-[var(--tertiary-color)] hover:decoration-[var(--primary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 rounded-sm"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{faqs.chatLabel}</span>
        </button>
        <span>or</span>
        <button
          type="button"
          onClick={() => copyEmail()}
          className="inline-flex cursor-pointer items-center gap-1 font-medium text-neutral-800 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 rounded-sm"
        >
          {copied ? (
            <Check
              className="h-3.5 w-3.5 text-[var(--primary-color)]"
              aria-hidden="true"
            />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? "Copied email!" : faqs.copyEmailLabel}</span>
        </button>
        <span aria-hidden="true">.</span>
      </div>
    </section>
  );
}
