"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Contrast,
  Globe,
  Layers,
  LayoutTemplate,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  RotateCcw,
  Search,
  Smartphone,
  Sparkles,
  Video,
  VideoOff,
} from "lucide-react";
import { HighlightPhrase } from "@/components/architectural-frame";
import { siteConfig, type ServiceCapability } from "@/content/site";

const CAPABILITY_ICONS: Record<
  ServiceCapability["icon"],
  React.ComponentType<{ className?: string }>
> = {
  layout: LayoutTemplate,
  smartphone: Smartphone,
  contrast: Contrast,
  layers: Layers,
  "message-square": MessageSquare,
  sparkles: Sparkles,
};

const AVATAR_COLORS = [
  "#1e3a8a",
  "#0f766e",
  "#374151",
  "#9a3412",
  "#4338ca",
];

const BRAND_DOMAIN = siteConfig.brand.email.split("@")[1] ?? "example.com";
const CONTACT_INITIAL = siteConfig.brand.contactName.slice(0, 1).toUpperCase();
const CONTACT_INITIALS = siteConfig.brand.contactName.slice(0, 2).toUpperCase();

const PREVIEW_TABS = [
  { id: "live", label: "Live Site" },
  { id: "design", label: "Design" },
] as const;

function BrowserPreviewScene() {
  const [activeTab, setActiveTab] = useState<"live" | "design">("live");
  const tabRefs = useRef<Record<"live" | "design", HTMLButtonElement | null>>({
    live: null,
    design: null,
  });

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (currentIndex + delta + PREVIEW_TABS.length) % PREVIEW_TABS.length;
    const nextTab = PREVIEW_TABS[nextIndex];
    setActiveTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <div className="flex h-full w-full flex-col justify-end bg-gradient-to-b from-neutral-50/80 to-neutral-100/70 px-4 pt-5 sm:px-6">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-t-xl border border-b-0 border-neutral-200/90 bg-white shadow-[0_-4px_20px_-8px_rgba(0,0,0,0.08)]">
        {/* Browser chrome bar */}
        <div className="flex items-center justify-between gap-2 border-b border-neutral-200/80 bg-neutral-50/90 px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          </div>

          <div
            role="tablist"
            aria-label="Browser preview mode"
            className="inline-flex items-center rounded-md border border-neutral-200/90 bg-neutral-100 p-0.5"
          >
            {PREVIEW_TABS.map((tab, index) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  id={`services-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`services-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative rounded-[4px] px-2.5 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] ${
                    isActive
                      ? "text-neutral-900"
                      : "text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-browser-tab"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      className="absolute inset-0 rounded-[4px] bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-1 rounded border border-neutral-200/70 bg-white px-2 py-0.5 text-[10px] font-mono text-neutral-400 sm:flex">
            <Globe className="h-2.5 w-2.5" />
            <span>{BRAND_DOMAIN}</span>
          </div>
        </div>

        {/* Interactive viewport */}
        <div className="relative flex-1 overflow-hidden p-4">
          <AnimatePresence mode="wait">
            {activeTab === "live" ? (
              <motion.div
                key="live"
                id="services-panel-live"
                role="tabpanel"
                aria-labelledby="services-tab-live"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between gap-3"
              >
                {/* Mini nav */}
                <div className="flex items-center justify-between border-b border-dotted border-neutral-200 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[var(--primary-color)]" />
                    <span className="text-[11px] font-semibold tracking-tight text-neutral-900">
                      {siteConfig.brand.wordmark}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[9px] text-neutral-500">
                    <span>Work</span>
                    <span>Pricing</span>
                    <span className="rounded bg-neutral-900 px-1.5 py-0.5 font-medium text-white">
                      Book
                    </span>
                  </div>
                </div>

                {/* Mini hero */}
                <div className="space-y-1.5 text-center">
                  <p className="font-display text-xs font-semibold leading-snug tracking-tight text-neutral-900 sm:text-sm">
                    Websites that{" "}
                    <span className="inline-block rounded-[2px] bg-[var(--primary-color)] px-1 text-white">
                      earn trust
                    </span>{" "}
                    fast
                  </p>
                  <p className="mx-auto max-w-[240px] text-[10px] leading-relaxed text-neutral-500">
                    Sharp hierarchy, calm motion, and production Next.js code.
                  </p>
                </div>

                {/* Mini preview band */}
                <div className="mt-auto grid h-16 grid-cols-3 gap-2 rounded-lg border border-neutral-200/80 bg-gradient-to-br from-neutral-100 via-neutral-50 to-white p-2">
                  <div className="col-span-2 flex flex-col justify-end rounded-md bg-gradient-to-tr from-neutral-800 via-neutral-600 to-neutral-300 p-2">
                    <span className="text-[9px] font-medium text-white/90">
                      Hero Visual
                    </span>
                  </div>
                  <div className="flex flex-col justify-between rounded-md border border-neutral-200/80 bg-white p-1.5">
                    <span className="h-1.5 w-8 rounded-full bg-[var(--primary-color)]/80" />
                    <span className="h-1 w-full rounded-full bg-neutral-200" />
                    <span className="h-1 w-4/5 rounded-full bg-neutral-200" />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="design"
                id="services-panel-design"
                role="tabpanel"
                aria-labelledby="services-tab-design"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="grid h-full grid-cols-12 gap-2.5"
              >
                {/* Layer sidebar */}
                <div className="col-span-4 flex flex-col gap-1 rounded-md border border-neutral-200/80 bg-neutral-50 p-2 font-mono text-[9px] text-neutral-600">
                  <div className="mb-0.5 text-[8px] font-semibold uppercase tracking-wider text-neutral-400">
                    Layers
                  </div>
                  <div className="rounded bg-[var(--primary-color)]/10 px-1.5 py-1 font-medium text-[var(--primary-color)]">
                    # Hero Frame
                  </div>
                  <div className="px-1.5 py-0.5 text-neutral-500">
                    T Headline
                  </div>
                  <div className="px-1.5 py-0.5 text-neutral-500">
                    &#9633; Primary CTA
                  </div>
                  <div className="px-1.5 py-0.5 text-neutral-500">
                    &#9633; Visual Grid
                  </div>
                </div>

                {/* Wireframe canvas */}
                <div className="relative col-span-8 flex flex-col justify-between rounded-md border border-dashed border-[var(--primary-color)]/60 bg-neutral-50/40 p-2.5">
                  <span className="absolute -top-2 left-2 rounded-sm bg-[var(--primary-color)] px-1 py-0.5 font-mono text-[8px] leading-none text-white">
                    720 × 440
                  </span>

                  {/* Corner selection handles */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-1 -top-1 h-2 w-2 border border-[var(--primary-color)] bg-white"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 h-2 w-2 border border-[var(--primary-color)] bg-white"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -left-1 h-2 w-2 border border-[var(--primary-color)] bg-white"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 h-2 w-2 border border-[var(--primary-color)] bg-white"
                  />

                  <div className="space-y-1.5">
                    <div className="h-3 w-3/4 rounded-sm border border-dashed border-neutral-400/70 bg-white" />
                    <div className="h-2 w-1/2 rounded-sm border border-dashed border-neutral-300 bg-white" />
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 pt-2">
                    <div className="col-span-2 h-12 rounded-sm border border-dashed border-neutral-400/60 bg-white hatch-pattern" />
                    <div className="h-12 rounded-sm border border-dashed border-neutral-400/60 bg-white" />
                  </div>

                  <div className="flex items-center justify-between font-mono text-[8px] text-neutral-400">
                    <span>gap: 16px</span>
                    <span>radius: 8px</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function NotificationPhoneScene() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex h-full w-full items-end justify-center bg-gradient-to-b from-neutral-50/80 to-neutral-100/70 px-6 pt-5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative flex h-full w-full max-w-[272px] flex-col overflow-hidden rounded-t-[28px] border-[5px] border-b-0 border-neutral-900 bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-700 px-3.5 pt-2.5 shadow-lg">
        {/* Dynamic island */}
        <div
          aria-hidden="true"
          className="mx-auto mb-2 h-3.5 w-16 rounded-full bg-black"
        />

        {/* Lock screen clock */}
        <div className="mb-3 text-center text-white">
          <div className="text-[9px] font-medium text-white/60">
            Tuesday, December 25
          </div>
          <div className="font-display text-2xl font-semibold leading-none tracking-tight">
            9:41
          </div>
        </div>

        {/* Stacked push notifications */}
        <div className="relative flex flex-col">
          <motion.div
            animate={{ y: hovered ? -3 : 0, scale: hovered ? 1.01 : 1 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="relative z-30 flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/95 p-2.5 shadow-md backdrop-blur"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--primary-color)] text-[10px] font-bold text-white">
              {CONTACT_INITIAL}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[11px] font-semibold text-neutral-900">
                  {siteConfig.brand.contactName}: Pushed to prod
                </p>
                <span className="shrink-0 text-[9px] text-neutral-400">now</span>
              </div>
              <p className="truncate text-[10px] text-neutral-500">
                Updated hero spring curve &amp; pricing grid.
              </p>
            </div>
          </motion.div>

          <motion.div
            animate={{
              y: hovered ? 6 : -6,
              scale: hovered ? 1 : 0.96,
              opacity: hovered ? 1 : 0.92,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-20 flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/90 p-2.5 shadow-sm backdrop-blur"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-white">
              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[11px] font-semibold text-neutral-900">
                  Deploy: Ready in 18s
                </p>
                <span className="shrink-0 text-[9px] text-neutral-400">2m</span>
              </div>
              <p className="truncate text-[10px] text-neutral-500">
                {BRAND_DOMAIN} • Lighthouse 99
              </p>
            </div>
          </motion.div>

          <motion.div
            animate={{
              y: hovered ? 14 : -14,
              scale: hovered ? 0.97 : 0.91,
              opacity: hovered ? 0.72 : 0.45,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            aria-hidden="true"
            className="relative z-10 h-9 rounded-xl border border-white/10 bg-white/70"
          />
        </div>
      </div>
    </div>
  );
}

function AiSeoPromptScene() {
  const keys = ["⌘", "K", "S", "E", "O", "↑", "↵", "F", "1", "2", "3", "4"];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-neutral-50/90 p-5 sm:p-6">
      {/* Subtle keycap grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-6 gap-2 p-3 opacity-60"
      >
        {Array.from({ length: 18 }).map((_, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center rounded-lg border border-neutral-200/80 bg-white/70 font-mono text-[10px] text-neutral-300 shadow-[inset_0_-2px_0_rgba(0,0,0,0.03)]"
          >
            {keys[idx % keys.length]}
          </div>
        ))}
      </div>

      {/* Floating AI prompt card */}
      <motion.div
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="relative z-10 w-full max-w-[330px] rounded-xl border border-neutral-200/90 bg-white p-3.5 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.12)]"
      >
        {/* Query input */}
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-neutral-200/80 bg-neutral-50 px-2.5 py-2">
          <Search className="h-3.5 w-3.5 shrink-0 text-[var(--primary-color)]" />
          <p className="truncate text-[11px] font-medium text-neutral-800">
            Best studio for a Series A launch site?
          </p>
        </div>

        {/* Concise AI answer */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-neutral-400">
            <Sparkles className="h-3 w-3 text-[var(--primary-color)]" />
            <span>Answer</span>
          </div>
          <p className="text-[11px] leading-relaxed text-neutral-600">
            <span className="font-semibold text-neutral-900">
              {siteConfig.brand.name}
            </span>{" "}
            ships fixed-scope marketing sites in 1–4 weeks with crisp hierarchy,
            semantic SEO markup, and clean Next.js code.
          </p>

          {/* Source citation pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {[BRAND_DOMAIN, "kestrel.audio", "boreal.dev"].map(
              (source) => (
                <span
                  key={source}
                  className="inline-flex items-center gap-1 rounded-full border border-neutral-200/80 bg-neutral-50 px-2 py-0.5 font-mono text-[9px] text-neutral-500"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary-color)]/80" />
                  {source}
                </span>
              )
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function VideoCallScene() {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [ended, setEnded] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-neutral-50/80 to-neutral-100/70 p-4 sm:p-5">
      <div className="relative flex h-full w-full max-w-[340px] flex-col justify-between overflow-hidden rounded-xl border border-neutral-800/80 bg-neutral-900 p-3.5 text-white shadow-md">
        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-medium backdrop-blur">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                ended ? "bg-neutral-400" : "animate-pulse bg-emerald-400 motion-reduce:animate-none"
              }`}
            />
            <span>{ended ? "Ended" : "Live • 04:12"}</span>
          </div>

          {/* Corner PiP tile */}
          <div className="flex h-11 w-14 flex-col items-center justify-center rounded-lg border border-white/20 bg-neutral-800/95 shadow-sm">
            {cameraOff ? (
              <VideoOff className="h-3.5 w-3.5 text-neutral-400" />
            ) : (
              <span className="text-[10px] font-semibold text-white/90">
                You
              </span>
            )}
            <span className="mt-0.5 text-[8px] text-neutral-400">
              {muted ? "Muted" : "Active"}
            </span>
          </div>
        </div>

        {/* Center stylized avatar stage */}
        <div className="relative flex flex-1 flex-col items-center justify-center gap-2">
          {ended ? (
            <div className="flex flex-col items-center gap-2 text-center">
              <p className="text-xs font-medium text-white/90">
                Strategy sync ended
              </p>
              <button
                type="button"
                onClick={() => {
                  setEnded(false);
                  setMuted(false);
                  setCameraOff(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-medium text-white transition-colors hover:bg-white/25"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Rejoin call</span>
              </button>
            </div>
          ) : (
            <>
              <div className="relative flex h-16 w-16 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[var(--primary-color)]/25 ring-1 ring-[var(--primary-color)]/40"
                />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-color)] font-display text-sm font-semibold text-white shadow-inner">
                  {CONTACT_INITIALS}
                </div>
              </div>
              <div className="text-center">
                <p className="text-[11px] font-medium text-white">
                  {siteConfig.brand.contactName} — {siteConfig.brand.wordmark}
                </p>
                <p className="text-[9px] text-neutral-400">
                  Design &amp; scope kickoff
                </p>
              </div>
            </>
          )}
        </div>

        {/* Interactive call controls */}
        <div className="relative z-10 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            aria-label={muted ? "Unmute microphone" : "Mute microphone"}
            aria-pressed={muted}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              muted
                ? "border-red-400/50 bg-red-500/90 text-white"
                : "border-white/15 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {muted ? (
              <MicOff className="h-3.5 w-3.5" />
            ) : (
              <Mic className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setCameraOff((prev) => !prev)}
            aria-label={cameraOff ? "Turn camera on" : "Turn camera off"}
            aria-pressed={cameraOff}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              cameraOff
                ? "border-red-400/50 bg-red-500/90 text-white"
                : "border-white/15 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {cameraOff ? (
              <VideoOff className="h-3.5 w-3.5" />
            ) : (
              <Video className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setEnded(true)}
            aria-label="End call preview"
            className="flex h-8 items-center gap-1 rounded-full bg-red-500 px-3 text-[10px] font-medium text-white transition-colors hover:bg-red-600"
          >
            <PhoneOff className="h-3 w-3" />
            <span>End</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const { services } = siteConfig;

  const sceneById: Record<string, React.ReactNode> = {
    "web-design-dev": <BrowserPreviewScene />,
    microinteractions: <NotificationPhoneScene />,
    "copy-seo": <AiSeoPromptScene />,
    consultation: <VideoCallScene />,
  };

  return (
    <section
      id="services"
      className="scroll-mt-20 px-5 py-20 sm:px-8 md:px-10 md:py-24"
    >
      {/* Centered section headline */}
      <div className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
        <h2 className="font-display text-3xl font-semibold leading-[1.2] tracking-tight text-neutral-900 sm:text-4xl">
          {services.headlinePrefix}{" "}
          <HighlightPhrase>{services.headlineHighlight}</HighlightPhrase>
        </h2>
      </div>

      {/* 2x2 Bento Grid of Mocked UI Scenes */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {services.bentoCards.map((card) => (
          <article
            key={card.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white transition-colors duration-200 hover:border-neutral-300"
          >
            <div className="h-[245px] w-full overflow-hidden border-b border-neutral-100 sm:h-[260px]">
              {sceneById[card.id]}
            </div>
            <div className="flex flex-col gap-1.5 p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold tracking-tight text-neutral-900 sm:text-lg">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-500">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Full-width capability banner */}
      <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-xl border border-neutral-200/90 bg-neutral-50/70 p-6 sm:flex-row sm:items-center sm:p-8 md:mt-5">
        <div className="max-w-lg space-y-1.5">
          <h3 className="font-display text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">
            {services.banner.title}
          </h3>
          <p className="text-sm leading-relaxed text-neutral-500">
            {services.banner.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <div className="flex -space-x-2.5" aria-hidden="true">
            {services.banner.avatarInitials.map((initials, idx) => (
              <span
                key={initials}
                style={{ backgroundColor: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[11px] font-semibold text-white shadow-xs"
              >
                {initials}
              </span>
            ))}
          </div>
          <p className="text-xs font-medium text-neutral-500">
            {services.banner.trustLabel}
          </p>
        </div>
      </div>

      {/* Lower 6-item capability grid */}
      <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-dotted border-neutral-300/90 bg-white sm:grid-cols-2 lg:grid-cols-3">
        {services.capabilities.map((capability, idx) => {
          const Icon = CAPABILITY_ICONS[capability.icon];
          return (
            <div
              key={capability.id}
              className={`flex flex-col gap-2.5 p-6 ${
                idx < services.capabilities.length - 1
                  ? "border-b border-dotted border-neutral-300/80"
                  : ""
              } ${
                idx % 2 === 0 ? "sm:border-r sm:border-dotted sm:border-neutral-300/80" : "sm:border-r-0"
              } ${
                idx % 3 !== 2
                  ? "lg:border-r lg:border-dotted lg:border-neutral-300/80"
                  : "lg:border-r-0"
              } ${
                idx >= 3 ? "lg:border-b-0" : "lg:border-b"
              } ${idx >= 4 ? "sm:border-b-0" : ""}`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200/80 bg-neutral-50 text-[var(--primary-color)] transition-colors duration-200">
                <Icon className="h-4 w-4" />
              </div>
              <h4 className="font-display text-sm font-semibold tracking-tight text-neutral-900 sm:text-[15px]">
                {capability.title}
              </h4>
              <p className="text-sm leading-relaxed text-neutral-500">
                {capability.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
