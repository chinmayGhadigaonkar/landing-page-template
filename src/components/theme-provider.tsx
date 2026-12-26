"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type DisplayFontId = "geist" | "schibsted";
export type AccentPresetId = "cobalt" | "emerald" | "amber" | "ink";

export const DISPLAY_FONTS: Record<DisplayFontId, { label: string; shortLabel: string }> = {
  geist: { label: "Geist", shortLabel: "Geist" },
  schibsted: { label: "Schibsted Grotesk", shortLabel: "Schibsted" },
};

export const DISPLAY_FONT_ORDER: DisplayFontId[] = ["geist", "schibsted"];

export const ACCENT_PRESETS: Record<
  AccentPresetId,
  { label: string; primary: string; secondary: string; tertiary: string }
> = {
  cobalt: {
    label: "Cobalt",
    primary: "#2667ff",
    secondary: "#3f8efc",
    tertiary: "#2176ff",
  },
  emerald: {
    label: "Emerald",
    primary: "#059669",
    secondary: "#10b981",
    tertiary: "#047857",
  },
  amber: {
    label: "Amber",
    primary: "#ea580c",
    secondary: "#f97316",
    tertiary: "#c2410c",
  },
  ink: {
    label: "Ink",
    primary: "#171717",
    secondary: "#404040",
    tertiary: "#0a0a0a",
  },
};

export const ACCENT_ORDER: AccentPresetId[] = ["cobalt", "emerald", "amber", "ink"];

const STORAGE_KEYS = {
  font: "northbridge:display-font",
  accent: "northbridge:accent",
} as const;

type ThemeContextValue = {
  displayFont: DisplayFontId;
  accent: AccentPresetId;
  setDisplayFont: (font: DisplayFontId) => void;
  cycleDisplayFont: () => void;
  setAccent: (accent: AccentPresetId) => void;
  cycleAccent: () => void;
  isInquiryOpen: boolean;
  selectedTier: string | null;
  openInquiry: (tier?: string | null) => void;
  closeInquiry: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyRootTheme(font: DisplayFontId, accent: AccentPresetId) {
  const root = document.documentElement;
  root.dataset.displayFont = font;
  root.dataset.accent = accent;
  const preset = ACCENT_PRESETS[accent];
  root.style.setProperty("--primary-color", preset.primary);
  root.style.setProperty("--secondary-color", preset.secondary);
  root.style.setProperty("--tertiary-color", preset.tertiary);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [displayFont, setDisplayFontState] = useState<DisplayFontId>("geist");
  const [accent, setAccentState] = useState<AccentPresetId>("cobalt");
  const [hydrated, setHydrated] = useState(false);

  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedFont = window.localStorage.getItem(STORAGE_KEYS.font) as DisplayFontId | null;
      const savedAccent = window.localStorage.getItem(STORAGE_KEYS.accent) as AccentPresetId | null;

      const resolvedFont: DisplayFontId =
        savedFont && savedFont in DISPLAY_FONTS ? savedFont : "geist";
      const resolvedAccent: AccentPresetId =
        savedAccent && savedAccent in ACCENT_PRESETS ? savedAccent : "cobalt";

      setDisplayFontState(resolvedFont);
      setAccentState(resolvedAccent);
      applyRootTheme(resolvedFont, resolvedAccent);
    } catch {
      applyRootTheme("geist", "cobalt");
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    applyRootTheme(displayFont, accent);
    try {
      window.localStorage.setItem(STORAGE_KEYS.font, displayFont);
      window.localStorage.setItem(STORAGE_KEYS.accent, accent);
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [displayFont, accent, hydrated]);

  const setDisplayFont = useCallback((font: DisplayFontId) => {
    setDisplayFontState(font);
  }, []);

  const cycleDisplayFont = useCallback(() => {
    setDisplayFontState((prev) => {
      const idx = DISPLAY_FONT_ORDER.indexOf(prev);
      return DISPLAY_FONT_ORDER[(idx + 1) % DISPLAY_FONT_ORDER.length];
    });
  }, []);

  const setAccent = useCallback((nextAccent: AccentPresetId) => {
    setAccentState(nextAccent);
  }, []);

  const cycleAccent = useCallback(() => {
    setAccentState((prev) => {
      const idx = ACCENT_ORDER.indexOf(prev);
      return ACCENT_ORDER[(idx + 1) % ACCENT_ORDER.length];
    });
  }, []);

  const openInquiry = useCallback((tier?: string | null) => {
    setSelectedTier(tier ?? null);
    setIsInquiryOpen(true);
  }, []);

  const closeInquiry = useCallback(() => {
    setIsInquiryOpen(false);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        displayFont,
        accent,
        setDisplayFont,
        cycleDisplayFont,
        setAccent,
        cycleAccent,
        isInquiryOpen,
        selectedTier,
        openInquiry,
        closeInquiry,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}

export function useInquiry() {
  const { isInquiryOpen, selectedTier, openInquiry, closeInquiry } = useTheme();
  return { isInquiryOpen, selectedTier, openInquiry, closeInquiry };
}
