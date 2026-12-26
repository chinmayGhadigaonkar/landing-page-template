"use client";

import React from "react";
import {
  Check,
  Code2,
  Copy,
  HelpCircle,
  MessageCircle,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HighlightPhrase } from "@/components/architectural-frame";
import { useInquiry } from "@/components/theme-provider";
import { useCopyEmail } from "@/components/toast-provider";
import { siteConfig } from "@/content/site";

const FAQ_ICONS = [
  Code2,
  MessageSquare,
  ShieldCheck,
  MessageCircle,
  RefreshCw,
  Sparkles,
];

export function FaqSection() {
  const { faqs, brand } = siteConfig;
  const { openInquiry } = useInquiry();
  const { copyEmail, copied } = useCopyEmail(brand.email);

  return (
    <section
      id="faqs"
      className="scroll-mt-20 bg-white px-6 py-20 sm:px-10 md:px-12 md:py-24"
    >
      <div className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
        <h2 className="font-display text-2xl font-semibold leading-[1.3] tracking-tight text-balance text-neutral-900 sm:text-3xl">
          {faqs.headlinePrefix}{" "}
          <HighlightPhrase>{faqs.headlineHighlight}</HighlightPhrase>{" "}
          {faqs.headlineSuffix}
        </h2>
      </div>

      {/* Open 2-column Q&A grid matching reference layout */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
        {faqs.items.map((item, index) => {
          const Icon = FAQ_ICONS[index % FAQ_ICONS.length] ?? HelpCircle;

          return (
            <article key={item.id} className="flex flex-col gap-2">
              <h3 className="flex items-start gap-2.5 font-display text-[15px] font-semibold leading-snug tracking-tight text-neutral-900">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[var(--primary-color)] text-white transition-colors duration-200"
                >
                  <Icon className="h-3 w-3" strokeWidth={2.2} />
                </span>
                <span>{item.question}</span>
              </h3>
              <p className="pl-[30px] text-sm leading-relaxed text-neutral-600">
                {item.answer}
              </p>
            </article>
          );
        })}
      </div>

      {/* Bottom prompt row */}
      <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-1.5 gap-y-2 text-center text-sm text-neutral-500">
        <span>{faqs.promptPrefix}</span>
        <button
          type="button"
          onClick={() => openInquiry()}
          className="inline-flex cursor-pointer items-center gap-1 rounded-sm font-medium text-[var(--primary-color)] underline decoration-[var(--primary-color)]/30 underline-offset-4 transition-colors hover:text-[var(--tertiary-color)] hover:decoration-[var(--primary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{faqs.chatLabel}</span>
        </button>
        <span>or</span>
        <button
          type="button"
          onClick={() => copyEmail()}
          className="inline-flex cursor-pointer items-center gap-1 rounded-sm font-medium text-neutral-800 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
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
