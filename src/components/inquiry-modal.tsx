"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import { useInquiry } from "@/components/theme-provider";
import { useToast } from "@/components/toast-provider";
import { siteConfig } from "@/content/site";

const PACKAGE_OPTIONS = [
  ...siteConfig.pricing.packages.map((p) => p.name),
  siteConfig.pricing.customWork.title,
  "General inquiry",
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

type FormErrors = {
  name?: string;
  email?: string;
  summary?: string;
};

function normalizePackage(tier: string | null): string {
  if (!tier) return "General inquiry";
  const match = PACKAGE_OPTIONS.find(
    (option) => option.toLowerCase() === tier.toLowerCase()
  );
  return match ?? "General inquiry";
}

export function InquiryModal() {
  const { isInquiryOpen, selectedTier, closeInquiry } = useInquiry();
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pkg, setPkg] = useState<string>("General inquiry");
  const [summary, setSummary] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Reset form state cleanly whenever modal is opened/reopened
  useEffect(() => {
    if (isInquiryOpen) {
      setName("");
      setEmail("");
      setPkg(normalizePackage(selectedTier));
      setSummary("");
      setErrors({});
      setSubmitted(false);
    }
  }, [isInquiryOpen, selectedTier]);

  // Focus management (on-open, restore-on-close), Tab focus trap, Escape dismissal & scroll lock
  useEffect(() => {
    if (!isInquiryOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusTimer = window.setTimeout(() => {
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      } else {
        closeButtonRef.current?.focus();
      }
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeInquiry();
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

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocusRef.current && document.contains(previousFocusRef.current)) {
        previousFocusRef.current.focus();
      }
      previousFocusRef.current = null;
    };
  }, [isInquiryOpen, closeInquiry]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (summary.trim().length < 8) {
      nextErrors.summary = "Share a brief note about your project (8+ chars).";
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    showToast(`Inquiry sent for ${pkg}`);
  };

  return (
    <AnimatePresence>
      {isInquiryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeInquiry}
            className="absolute inset-0 bg-neutral-950/50 backdrop-blur-[2px]"
          />

          {/* Dialog panel */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-dotted border-neutral-300/90 px-6 py-5">
              <div>
                <h2
                  id="inquiry-modal-title"
                  className="font-display text-lg font-semibold tracking-tight text-neutral-900"
                >
                  {submitted ? "Inquiry received" : "Start a project"}
                </h2>
                <p className="mt-0.5 text-sm text-neutral-500">
                  {submitted
                    ? `${siteConfig.brand.contactName} will get back to you within 24 hours.`
                    : `Tell ${siteConfig.brand.contactName} a bit about your timeline and goals.`}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeInquiry}
                aria-label="Close inquiry modal"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {submitted ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5 rounded-xl border border-neutral-200/80 bg-neutral-50 p-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary-color)] text-white">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </span>
                    <div className="space-y-1 text-sm">
                      <p className="font-medium text-neutral-900">
                        Thanks, {name.trim()} — your request is in.
                      </p>
                      <p className="text-neutral-600">
                        Selected package:{" "}
                        <span className="font-semibold text-neutral-900">
                          {pkg}
                        </span>
                      </p>
                      <p className="text-xs text-neutral-500">
                        We&apos;ll reply to{" "}
                        <span className="font-medium text-neutral-700">
                          {email.trim()}
                        </span>{" "}
                        within 24 hours with next steps.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={closeInquiry}
                    className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--primary-color)] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:brightness-95"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Alex Rivera"
                        className={`w-full rounded-lg border px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                            : "border-neutral-200 focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]/15"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="alex@company.com"
                        className={`w-full rounded-lg border px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                            : "border-neutral-200 focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]/15"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-package"
                      className="mb-1.5 block text-xs font-medium text-neutral-700"
                    >
                      Package
                    </label>
                    <select
                      id="inquiry-package"
                      value={pkg}
                      onChange={(e) => setPkg(e.target.value)}
                      className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[var(--primary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/15"
                    >
                      {PACKAGE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-summary"
                      className="mb-1.5 block text-xs font-medium text-neutral-700"
                    >
                      Project summary
                    </label>
                    <textarea
                      id="inquiry-summary"
                      rows={4}
                      value={summary}
                      onChange={(e) => {
                        setSummary(e.target.value);
                        if (errors.summary) {
                          setErrors((prev) => ({
                            ...prev,
                            summary: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.summary)}
                      placeholder="What are you building, and when would you like to launch?"
                      className={`w-full resize-none rounded-lg border px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 ${
                        errors.summary
                          ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                          : "border-neutral-200 focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)]/15"
                      }`}
                    />
                    {errors.summary && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.summary}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={closeInquiry}
                      className="rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary-color)] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
                    >
                      <span>Send inquiry</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
