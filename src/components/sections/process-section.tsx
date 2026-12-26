"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "motion/react";
import {
  CheckCircle2,
  ExternalLink,
  Hash,
  MousePointer2,
  Send,
  SlidersHorizontal,
  Square,
  Type,
} from "lucide-react";
import { siteConfig, type ProcessStage } from "@/content/site";

type ChatMessage = {
  id: string;
  sender: string;
  initials: string;
  avatarColor: string;
  time: string;
  text: string;
  isVisitor?: boolean;
  previewCard?: {
    title: string;
    subtitle: string;
    status: string;
  };
};

const BRAND_DOMAIN = siteConfig.brand.email.split("@")[1] ?? "example.com";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m-1",
    sender: siteConfig.brand.contactName,
    initials: siteConfig.brand.contactName.slice(0, 2).toUpperCase(),
    avatarColor: "bg-[var(--primary-color)] text-white",
    time: "10:14 AM",
    text: "Shipped the updated hero spring curve and tighter mobile rhythm.",
    previewCard: {
      title: "Preview · hero-spring-v3",
      subtitle: `${BRAND_DOMAIN}/v3`,
      status: "Ready",
    },
  },
  {
    id: "m-2",
    sender: "Daniel",
    initials: "DC",
    avatarColor: "bg-neutral-800 text-white",
    time: "10:21 AM",
    text: "Feels super calm and crisp. Good to lock this direction for launch.",
  },
];

function badgeClasses(color: ProcessStage["badgeColor"]) {
  switch (color) {
    case "accent":
      return "bg-[var(--primary-color)]/10 text-[var(--primary-color)] ring-1 ring-[var(--primary-color)]/25";
    case "amber":
      return "bg-amber-500/10 text-amber-700 ring-1 ring-amber-500/25";
    case "emerald":
      return "bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/25";
    case "neutral":
    default:
      return "bg-neutral-900/[0.06] text-neutral-700 ring-1 ring-neutral-900/15";
  }
}

/**
 * Scene 1: Figma-inspired collaborative workspace canvas with miniature
 * artboards, compact page list sidebar, and floating drifting cursor badge.
 */
function DesigningScene() {
  const pages = [
    { name: "Cover", active: false },
    { name: "Landing v2", active: true },
    { name: "Tokens", active: false },
    { name: "Mobile", active: false },
  ];

  return (
    <div className="relative h-[252px] w-full overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] select-none">
      {/* Top workspace toolbar */}
      <div className="flex h-8 items-center justify-between border-b border-neutral-200/80 bg-neutral-50/90 px-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
          </div>
          <span className="ml-1 font-mono text-[10px] font-medium text-neutral-600">
            {siteConfig.brand.wordmark} v2.2
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-neutral-400">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-[var(--primary-color)]/10 text-[var(--primary-color)]">
            <MousePointer2 className="h-3 w-3" />
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded hover:bg-neutral-200/60">
            <Square className="h-2.5 w-2.5" />
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded hover:bg-neutral-200/60">
            <Type className="h-2.5 w-2.5" />
          </span>
          <span className="ml-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
        </div>
      </div>

      {/* Main split body */}
      <div className="flex h-[calc(100%-2rem)]">
        {/* Compact page list sidebar */}
        <div className="hidden w-[96px] shrink-0 border-r border-neutral-200/80 bg-neutral-50/60 p-2 sm:block">
          <p className="mb-1.5 px-1.5 font-mono text-[9px] uppercase tracking-wider text-neutral-400">
            Pages
          </p>
          <ul className="space-y-0.5">
            {pages.map((page) => (
              <li
                key={page.name}
                className={`rounded px-1.5 py-1 text-[10px] font-medium transition-colors ${
                  page.active
                    ? "bg-[var(--primary-color)]/10 text-[var(--primary-color)]"
                    : "text-neutral-500"
                }`}
              >
                {page.name}
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-neutral-200/70 pt-2">
            <p className="mb-1 px-1.5 font-mono text-[9px] uppercase tracking-wider text-neutral-400">
              Layers
            </p>
            <div className="space-y-1 px-1.5">
              <div className="h-1.5 w-12 rounded-full bg-neutral-300/80" />
              <div className="h-1.5 w-9 rounded-full bg-neutral-200" />
              <div className="h-1.5 w-11 rounded-full bg-neutral-200" />
            </div>
          </div>
        </div>

        {/* Dot-grid canvas with artboards */}
        <div
          className="relative flex-1 overflow-hidden bg-neutral-50/40 p-4"
          style={{
            backgroundImage:
              "radial-gradient(rgb(212 212 212 / 0.85) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        >
          {/* Artboard 1: Desktop hero wireframe */}
          <div className="relative z-10 w-[198px] rounded-md border border-[var(--primary-color)]/45 bg-white p-2.5 shadow-sm ring-2 ring-[var(--primary-color)]/10 sm:w-[214px]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[8.5px] font-medium text-[var(--primary-color)]">
                Desktop · 1440
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary-color)]" />
            </div>
            {/* Mini navbar */}
            <div className="mb-2.5 flex items-center justify-between">
              <span className="h-2 w-8 rounded-sm bg-neutral-800" />
              <div className="flex gap-1">
                <span className="h-1.5 w-4 rounded-sm bg-neutral-200" />
                <span className="h-1.5 w-4 rounded-sm bg-neutral-200" />
                <span className="h-2.5 w-7 rounded-sm bg-[var(--primary-color)]" />
              </div>
            </div>
            {/* Mini hero headline bars */}
            <div className="space-y-1.5">
              <div className="h-2.5 w-4/5 rounded-[2px] bg-neutral-800" />
              <div className="flex items-center gap-1">
                <div className="h-2.5 w-10 rounded-[2px] bg-[var(--primary-color)]" />
                <div className="h-2.5 w-16 rounded-[2px] bg-neutral-800" />
              </div>
              <div className="h-1.5 w-3/4 rounded-full bg-neutral-200" />
            </div>
            {/* Mini CTA & cards */}
            <div className="mt-2.5 flex gap-1.5">
              <div className="h-4 w-14 rounded bg-neutral-900" />
              <div className="h-4 w-12 rounded border border-neutral-200 bg-neutral-50" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <div className="h-9 rounded border border-neutral-200/80 bg-neutral-50" />
              <div className="h-9 rounded border border-neutral-200/80 bg-neutral-50" />
            </div>
          </div>

          {/* Artboard 2: Secondary mobile card */}
          <div className="absolute right-3.5 bottom-3.5 w-[90px] rounded-md border border-neutral-200 bg-white p-2 shadow-sm">
            <span className="mb-1.5 block font-mono text-[8px] text-neutral-400">
              Mobile · 390
            </span>
            <div className="space-y-1">
              <div className="h-2 w-full rounded-[2px] bg-neutral-700" />
              <div className="h-2 w-3/4 rounded-[2px] bg-[var(--primary-color)]/80" />
              <div className="h-1.5 w-full rounded-full bg-neutral-200" />
            </div>
            <div className="mt-2 h-10 rounded border border-neutral-200/80 bg-neutral-50" />
          </div>

          {/* Floating collaborative cursor labeled Maya */}
          <motion.div
            aria-hidden="true"
            initial={{ x: 0, y: 0 }}
            animate={{
              x: [0, 16, -6, 10, 0],
              y: [0, -12, 8, -4, 0],
            }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute top-[54%] left-[44%] z-20 flex items-start gap-0.5"
          >
            <svg
              width="14"
              height="16"
              viewBox="0 0 14 16"
              fill="none"
              className="drop-shadow-sm"
            >
              <path
                d="M1 1L12.5 6.8L6.8 8.6L4.6 14.5L1 1Z"
                fill="var(--primary-color)"
                stroke="white"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            <span className="mt-2.5 rounded-full bg-[var(--primary-color)] px-2 py-0.5 text-[9.5px] font-medium text-white shadow-sm">
              {siteConfig.brand.contactName}
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/**
 * Scene 2: Minimal frameless laptop/device mockup displaying a crisp miniature
 * landing layout wireframe, 100 performance pill badges, and green live-deploy chip.
 */
function DevelopmentScene() {
  const scores = [
    { label: "Perf", value: "100" },
    { label: "A11y", value: "100" },
    { label: "SEO", value: "100" },
  ];

  return (
    <div className="relative flex h-[252px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-neutral-200/90 bg-neutral-50/70 px-4 pt-5 pb-4 select-none">
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(229 229 229 / 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgb(229 229 229 / 0.6) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Top status strip */}
      <div className="relative z-10 mb-3 flex w-full max-w-[320px] items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-white px-2.5 py-1 text-[10px] font-medium text-emerald-700 shadow-xs">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Live · Production
        </div>
        <div className="flex items-center gap-1">
          {scores.map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1 rounded-full border border-neutral-200/90 bg-white px-2 py-0.5 font-mono text-[9.5px] font-medium text-neutral-700 shadow-xs"
            >
              <span className="text-emerald-600">{item.value}</span>
              <span className="text-neutral-400">{item.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Minimal frameless laptop mockup */}
      <div className="relative z-10 w-full max-w-[300px]">
        <div className="overflow-hidden rounded-t-xl border border-neutral-300/90 bg-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)]">
          {/* Browser bar */}
          <div className="flex items-center gap-2 border-b border-neutral-200/80 bg-neutral-50 px-3 py-1.5">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
            </div>
            <div className="mx-auto flex h-3.5 w-36 items-center justify-center rounded-sm bg-neutral-200/60 font-mono text-[8.5px] text-neutral-500">
              {BRAND_DOMAIN}
            </div>
            <CheckCircle2 className="h-3 w-3 text-emerald-500" />
          </div>

          {/* Miniature landing layout wireframe */}
          <div className="p-3.5">
            <div className="flex items-center justify-between">
              <span className="h-2 w-12 rounded-sm bg-neutral-800" />
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-5 rounded-full bg-neutral-200" />
                <span className="h-1.5 w-5 rounded-full bg-neutral-200" />
                <span className="h-3.5 w-9 rounded-[3px] bg-[var(--primary-color)]" />
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center text-center">
              <div className="h-2.5 w-40 rounded-[2px] bg-neutral-800" />
              <div className="mt-1.5 flex items-center gap-1">
                <span className="h-2.5 w-14 rounded-[2px] bg-[var(--primary-color)]" />
                <span className="h-2.5 w-16 rounded-[2px] bg-neutral-800" />
              </div>
              <div className="mt-2 h-1.5 w-44 rounded-full bg-neutral-200" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-10 rounded-md border border-neutral-200/80 bg-neutral-50 p-1.5">
                <div className="h-1.5 w-6 rounded-full bg-[var(--primary-color)]/60" />
                <div className="mt-1.5 h-1 w-full rounded-full bg-neutral-200" />
              </div>
              <div className="h-10 rounded-md border border-neutral-200/80 bg-neutral-50 p-1.5">
                <div className="h-1.5 w-6 rounded-full bg-neutral-400" />
                <div className="mt-1.5 h-1 w-full rounded-full bg-neutral-200" />
              </div>
              <div className="h-10 rounded-md border border-neutral-200/80 bg-neutral-50 p-1.5">
                <div className="h-1.5 w-6 rounded-full bg-emerald-500/70" />
                <div className="mt-1.5 h-1 w-full rounded-full bg-neutral-200" />
              </div>
            </div>
          </div>
        </div>

        {/* Sleek laptop base */}
        <div className="relative mx-auto h-2.5 w-[108%] -translate-x-[3.7%] rounded-b-lg border border-t-0 border-neutral-300/90 bg-gradient-to-b from-neutral-200/90 to-neutral-100 shadow-xs">
          <div className="mx-auto h-1 w-14 rounded-b-sm bg-neutral-300/80" />
        </div>
      </div>
    </div>
  );
}

/**
 * Scene 3: Interactive spring/motion tuning card with a working accessible
 * range slider (0–100) driving live Motion spring physics on a preview puck.
 */
function MicrointeractionsScene() {
  const [tension, setTension] = useState(58);

  const stiffness = Math.round(120 + tension * 3.8);
  const damping = Math.round(32 - tension * 0.18);

  const springScale = useSpring(0.92 + tension * 0.0024, {
    stiffness,
    damping,
    mass: 0.7,
  });

  useEffect(() => {
    springScale.set(0.92 + tension * 0.0024);
  }, [tension, springScale]);

  return (
    <div className="flex h-[252px] w-full flex-col justify-between overflow-hidden rounded-xl border border-neutral-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--primary-color)]/10 text-[var(--primary-color)]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold leading-none text-neutral-800">
              Spring physics
            </p>
            <p className="mt-0.5 font-mono text-[9.5px] text-neutral-400">
              useSpring · interactive
            </p>
          </div>
        </div>
        <span className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--primary-color)]">
          {tension}
        </span>
      </div>

      {/* Live spring preview track */}
      <div className="relative my-2 flex h-[92px] items-center overflow-hidden rounded-lg border border-dotted border-neutral-300 bg-neutral-50/70 px-5">
        {/* Subtle horizontal rail */}
        <div
          aria-hidden="true"
          className="absolute right-5 left-5 h-px border-t border-dashed border-neutral-300"
        />

        {/* Animated preview puck driven by spring physics */}
        <div className="relative flex w-full items-center">
          <motion.div
            style={{ scale: springScale }}
            initial={false}
            animate={{
              left: `${tension * 0.72}%`,
              rotate: (tension - 50) * 0.16,
            }}
            transition={{
              type: "spring",
              stiffness,
              damping,
              mass: 0.7,
            }}
            className="absolute flex items-center gap-1.5 rounded-lg bg-[var(--primary-color)] px-3 py-2 text-[11px] font-medium text-white shadow-[0_8px_18px_-6px_rgba(0,0,0,0.28)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
            <span className="font-mono tabular-nums">
              {tension < 35 ? "Calm" : tension < 72 ? "Crisp" : "Snappy"}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Slider control + numeric readouts */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between font-mono text-[9.5px] text-neutral-500">
          <label htmlFor="process-spring-slider">Response intensity</label>
          <span className="tabular-nums">
            stiffness <strong className="text-neutral-800">{stiffness}</strong>{" "}
            · damping <strong className="text-neutral-800">{damping}</strong>
          </span>
        </div>
        <input
          id="process-spring-slider"
          type="range"
          min={0}
          max={100}
          value={tension}
          onChange={(e) => setTension(Number(e.target.value))}
          aria-label="Spring response intensity"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-neutral-200 accent-[var(--primary-color)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
        />
        <div className="flex justify-between font-mono text-[9px] text-neutral-400">
          <span>0 · Soft</span>
          <span>50 · Balanced</span>
          <span>100 · Snappy</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Scene 4: Simulated #daily-updates Slack-style chat thread with realistic
 * starter messages, embedded preview link card, and working message composer.
 */
function CommunicationScene() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = feedRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const now = new Date();
    const time = now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: "You",
        initials: "YO",
        avatarColor: "bg-neutral-900 text-white",
        time,
        text: trimmed,
        isVisitor: true,
      },
    ]);
    setDraft("");
  }

  return (
    <div className="flex h-[252px] w-full flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {/* Channel header */}
      <div className="flex h-8 shrink-0 items-center justify-between border-b border-neutral-200/80 bg-neutral-50/90 px-3">
        <div className="flex items-center gap-1 text-[11px] font-semibold text-neutral-800">
          <Hash className="h-3 w-3 text-neutral-400" />
          daily-updates
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] text-neutral-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          3 active
        </span>
      </div>

      {/* Scrollable message feed */}
      <div
        ref={feedRef}
        className="flex-1 space-y-2.5 overflow-y-auto px-3 py-2.5"
        aria-live="polite"
      >
        {messages.map((msg) => (
          <div key={msg.id} className="flex items-start gap-2">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[9px] font-semibold ${msg.avatarColor}`}
            >
              {msg.initials}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[11px] font-semibold text-neutral-800">
                  {msg.sender}
                </span>
                <span className="font-mono text-[9px] text-neutral-400">
                  {msg.time}
                </span>
              </div>
              <p className="text-[11px] leading-snug text-neutral-600 break-words">
                {msg.text}
              </p>

              {msg.previewCard && (
                <div className="mt-1.5 flex items-center justify-between gap-2 rounded-md border border-neutral-200/90 border-l-2 border-l-[var(--primary-color)] bg-neutral-50/80 px-2.5 py-1.5">
                  <div className="min-w-0">
                    <p className="truncate text-[10.5px] font-medium text-neutral-800">
                      {msg.previewCard.title}
                    </p>
                    <p className="truncate font-mono text-[9px] text-neutral-400">
                      {msg.previewCard.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded bg-white px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 ring-1 ring-emerald-200/80">
                    {msg.previewCard.status}
                    <ExternalLink className="h-2.5 w-2.5" />
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Working message composer */}
      <form
        onSubmit={handleSubmit}
        className="flex shrink-0 items-center gap-1.5 border-t border-neutral-200/80 bg-neutral-50/60 p-2"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Message #daily-updates..."
          aria-label="Message daily updates channel"
          className="h-7 min-w-0 flex-1 rounded-md border border-neutral-200 bg-white px-2.5 text-[11px] text-neutral-800 placeholder:text-neutral-400 focus:border-[var(--primary-color)] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!draft.trim()}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--primary-color)] text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
}

function renderScene(id: ProcessStage["id"]) {
  switch (id) {
    case "designing":
      return <DesigningScene />;
    case "development":
      return <DevelopmentScene />;
    case "microinteractions":
      return <MicrointeractionsScene />;
    case "communication":
      return <CommunicationScene />;
    default:
      return null;
  }
}

export function ProcessSection() {
  const { heading, description, stages } = siteConfig.process;

  return (
    <section id="process" className="w-full scroll-mt-20">
      {/* Left-aligned section intro */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="px-6 py-12 md:px-10 md:py-16"
      >
        <h2 className="font-display max-w-xl text-3xl font-semibold tracking-tight text-neutral-900 md:text-[2.25rem] md:leading-[1.15]">
          {heading}
        </h2>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-neutral-500">
          {description}
        </p>
      </motion.div>

      {/* 2x2 Architectural bento grid framed by dotted dividers */}
      <div className="grid grid-cols-1 border-t border-dotted border-neutral-300/90 md:grid-cols-2">
        {stages.map((stage, index) => {
          const isLeftColumn = index % 2 === 0;
          const isTopRow = index < 2;
          const isLast = index === stages.length - 1;

          return (
            <motion.article
              key={stage.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: (index % 2) * 0.08,
                ease: "easeOut",
              }}
              className={`group flex flex-col gap-6 bg-white p-6 transition-colors duration-200 hover:bg-neutral-50/50 md:p-8 ${
                isLeftColumn
                  ? "md:border-r md:border-dotted md:border-neutral-300/90"
                  : ""
              } ${
                isTopRow
                  ? "border-b border-dotted border-neutral-300/90"
                  : !isLast
                    ? "border-b border-dotted border-neutral-300/90 md:border-b-0"
                    : ""
              }`}
            >
              <div className="scene-card-elevated rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-active:scale-[0.99]">
                {renderScene(stage.id)}
              </div>

              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_2px_6px_-1px_rgba(0,0,0,0.18)] ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105 group-active:scale-95 ${badgeClasses(
                    stage.badgeColor
                  )}`}
                >
                  {stage.number}
                </span>
                <p className="text-[14px] leading-relaxed text-neutral-500">
                  <strong className="font-display font-semibold text-neutral-900">
                    {stage.title}
                  </strong>{" "}
                  — {stage.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
