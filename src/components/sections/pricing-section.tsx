"use client";

import React from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { HighlightPhrase } from "@/components/architectural-frame";
import { useInquiry } from "@/components/theme-provider";
import { useCopyEmail } from "@/components/toast-provider";
import { siteConfig } from "@/content/site";

export function PricingSection() {
  const { openInquiry } = useInquiry();
  const { copyEmail, copied } = useCopyEmail(siteConfig.brand.email);
  const { pricing, brand } = siteConfig;

  return (
    <section id="pricing" className="scroll-mt-20 bg-white pt-20 pb-14 md:pt-24 md:pb-16">
      {/* Centered section headline */}
      <div className="mx-auto mb-12 max-w-3xl px-5 text-center sm:px-8 md:mb-14">
        <h2 className="font-display text-2xl font-semibold leading-[1.25] tracking-tight text-neutral-900 sm:text-3xl md:text-[2.15rem]">
          {pricing.headlinePrefix}{" "}
          <HighlightPhrase>{pricing.headlineHighlight}</HighlightPhrase>{" "}
          {pricing.headlineSuffix}
        </h2>
      </div>

      {/* Edge-to-edge zero-gap split 2-column Studio Packages */}
      <div className="grid w-full grid-cols-1 border-y border-dotted border-neutral-300/90 md:grid-cols-2">
        {pricing.packages.map((pkg) => {
          const isFeatured = Boolean(pkg.featured);

          return (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between p-7 transition-colors duration-200 sm:p-10 md:p-12 ${
                isFeatured
                  ? "bg-[var(--primary-color)] text-white"
                  : "border-b border-dotted border-neutral-300/90 bg-white text-neutral-900 md:border-b-0 md:border-r"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className={`font-display text-xl font-semibold tracking-tight ${
                      isFeatured ? "text-white" : "text-neutral-900"
                    }`}
                  >
                    {pkg.name}
                  </h3>

                  {pkg.badge && (
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-2.5">
                  <span
                    className={`font-display text-4xl font-semibold tracking-tight sm:text-[2.75rem] ${
                      isFeatured ? "text-white" : "text-neutral-900"
                    }`}
                  >
                    {pkg.price}
                  </span>
                  <span
                    className={`text-sm ${
                      isFeatured ? "text-white/75" : "text-neutral-500"
                    }`}
                  >
                    {pkg.priceNote}
                  </span>
                </div>

                <div
                  className={`my-6 border-t border-dotted ${
                    isFeatured ? "border-white/25" : "border-neutral-300/80"
                  }`}
                />

                {pkg.subLabel && (
                  <p className="mb-4 text-xs font-medium uppercase tracking-wider text-white/80">
                    {pkg.subLabel}
                  </p>
                )}

                <ul className="space-y-3">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature.label}
                      className="flex items-start justify-between gap-3 text-sm"
                    >
                      <span className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? "bg-white/20 text-white"
                              : "bg-[var(--primary-color)]/10 text-[var(--primary-color)]"
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span
                          className={
                            isFeatured ? "text-white/95" : "text-neutral-700"
                          }
                        >
                          {feature.label}
                        </span>
                      </span>

                      {feature.badge && (
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            isFeatured
                              ? "bg-white/15 text-white/90"
                              : "bg-neutral-100 text-neutral-500"
                          }`}
                        >
                          {feature.badge}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => openInquiry(pkg.name)}
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isFeatured
                      ? "bg-white text-[var(--primary-color)] shadow-sm hover:bg-neutral-50 focus-visible:outline-white"
                      : "bg-[var(--primary-color)] text-white shadow-sm hover:brightness-95 focus-visible:outline-[var(--primary-color)]"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Assurance note & quick actions */}
      <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-2.5 px-5 text-center sm:px-8">
        <p className="text-xs text-neutral-500 sm:text-sm">{pricing.footerNote}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openInquiry()}
            className="cursor-pointer text-xs font-medium text-[var(--primary-color)] underline decoration-[var(--primary-color)]/30 underline-offset-4 transition-colors hover:decoration-[var(--primary-color)] sm:text-sm"
          >
            {pricing.scheduleLabel}
          </button>
          <span className="text-neutral-300" aria-hidden="true">
            •
          </span>
          <button
            type="button"
            onClick={() => copyEmail(brand.email)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-neutral-400" />
            )}
            <span>{brand.email}</span>
          </button>
        </div>
      </div>

      {/* Edge-to-edge Custom work strip */}
      <div className="mt-10 flex w-full flex-col items-start justify-between gap-5 border-y border-dotted border-neutral-300/90 bg-neutral-50/50 px-6 py-7 sm:flex-row sm:items-center sm:px-10 md:px-12">
        <div className="max-w-xl space-y-1.5">
          <h3 className="font-display text-lg font-semibold tracking-tight text-neutral-900">
            {pricing.customWork.title}
          </h3>
          <p className="text-sm leading-relaxed text-neutral-500">
            {pricing.customWork.description}{" "}
            <button
              type="button"
              onClick={() => copyEmail(brand.email)}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-neutral-800 underline decoration-neutral-300 underline-offset-2 transition-colors hover:text-[var(--primary-color)]"
            >
              <span>{brand.email}</span>
              {copied ? (
                <Check className="h-3 w-3 text-emerald-600" />
              ) : (
                <Copy className="h-3 w-3 text-neutral-400" />
              )}
            </button>
          </p>
        </div>

        <button
          type="button"
          onClick={() => openInquiry("Custom work")}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[var(--primary-color)] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
        >
          <span>{pricing.customWork.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
