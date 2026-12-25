"use client";

import React from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useInquiry } from "@/components/theme-provider";
import { useCopyEmail } from "@/components/toast-provider";
import { siteConfig } from "@/content/site";

function SocialIcon({ name }: { name: "x" | "github" | "linkedin" }) {
  if (name === "x") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (name === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function ContactCtaSection() {
  const { openInquiry } = useInquiry();
  const { contact } = siteConfig;

  return (
    <section
      id="contact"
      className="scroll-mt-20 px-5 py-16 sm:px-8 md:px-10 md:py-20"
    >
      <div className="mx-auto flex min-h-44 max-w-4xl flex-col items-center justify-center rounded-xl border border-dotted border-neutral-300/90 bg-white px-6 py-12 text-center shadow-[0_8px_30px_-22px_rgba(0,0,0,0.1)] sm:px-10 sm:py-14">
        <h2 className="max-w-[26ch] font-display text-2xl font-semibold leading-[1.2] tracking-tight text-balance text-neutral-900 sm:text-3xl md:text-[2.15rem]">
          {contact.heading}
        </h2>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openInquiry()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--primary-color)] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:bg-[var(--tertiary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            <span>{contact.primaryCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
          >
            {contact.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { brand, footer } = siteConfig;
  const { copyEmail, copied } = useCopyEmail(brand.email);

  return (
    <footer className="border-t border-dotted border-neutral-300/80 bg-white/80 px-5 pt-14 pb-24 sm:px-8 md:px-10 md:pt-16 md:pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 rounded-sm"
            >
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[var(--primary-color)] text-white transition-colors duration-200"
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5"
                >
                  <path
                    d="M3 12V4L8 9.5L13 4V12"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-base font-semibold tracking-tight">
                {brand.wordmark}
              </span>
            </a>

            <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-neutral-600">
              {brand.tagline}
            </p>

            <button
              type="button"
              onClick={() => copyEmail()}
              aria-label={`Copy studio email address ${brand.email}`}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-dotted border-neutral-300 bg-neutral-50/80 px-3.5 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
            >
              {copied ? (
                <Check
                  className="h-3.5 w-3.5 text-[var(--primary-color)]"
                  aria-hidden="true"
                />
              ) : (
                <Copy className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
              )}
              <span>{copied ? "Copied!" : brand.email}</span>
            </button>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:pl-8">
            {footer.groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  {group.title}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-neutral-600 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 rounded-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-dotted border-neutral-300/80 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
            <span>{brand.copyright}</span>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <span>{brand.location}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {footer.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-neutral-500 transition-colors hover:border-neutral-200 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
