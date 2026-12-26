"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { siteConfig } from "@/content/site";

type ToastState = {
  id: number;
  message: string;
} | null;

type ToastContextValue = {
  showToast: (message: string, durationMs?: number) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastState>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string, durationMs = 2600) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    const id = Date.now();
    setToast({ id, message });
    timerRef.current = setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, durationMs);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 md:justify-end md:bottom-6 md:right-6 md:left-auto"
      >
        <AnimatePresence mode="wait">
          {toast && (
            <motion.div
              key={toast.id}
              role="status"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-center gap-2 rounded-full border border-neutral-800 bg-[#171717] px-4 py-2 text-xs font-medium text-white shadow-lg"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--primary-color)] text-white">
                <Check className="h-2.5 w-2.5 stroke-[3]" />
              </span>
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}

/**
 * Reusable clipboard-copy hook for studio email addresses with toast confirmation.
 */
export function useCopyEmail(defaultEmail: string = siteConfig.brand.email) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copyEmail = useCallback(
    async (emailOverride?: string) => {
      const target = emailOverride ?? defaultEmail;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(target);
        } else {
          const input = document.createElement("textarea");
          input.value = target;
          input.setAttribute("readonly", "");
          input.style.position = "fixed";
          input.style.opacity = "0";
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
        }
        setCopied(true);
        showToast(`Copied ${target}`);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setCopied(false), 2000);
        return true;
      } catch {
        showToast(`Email: ${target}`);
        return false;
      }
    },
    [defaultEmail, showToast]
  );

  return { copyEmail, copied };
}
