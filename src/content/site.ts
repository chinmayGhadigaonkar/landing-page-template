export type NavLink = {
  label: string;
  href: string;
};

export type ClientMark = {
  id: string;
  name: string;
  category: string;
};

export type ProcessStage = {
  id: string;
  number: string;
  title: string;
  description: string;
  badgeColor: "accent" | "amber" | "emerald" | "neutral";
};

export type WorkItem = {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string[];
  metricLabel: string;
  metricValue: string;
  liveUrl: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  avatarBg: string;
};

export type ServiceBentoCard = {
  id: string;
  title: string;
  description: string;
};

export type ServiceCapability = {
  id: string;
  icon:
    | "layout"
    | "smartphone"
    | "contrast"
    | "layers"
    | "message-square"
    | "sparkles";
  title: string;
  description: string;
};

export type StudioPackage = {
  id: string;
  name: string;
  badge?: string;
  featured?: boolean;
  price: string;
  priceNote: string;
  subLabel?: string;
  features: { label: string; badge?: string }[];
  ctaLabel: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FooterGroup = {
  title: string;
  links: { label: string; href: string }[];
};

export const siteConfig = {
  brand: {
    name: "Northbridge Studio",
    wordmark: "Northbridge",
    tagline: "Design & engineering for ambitious teams.",
    email: "hello@northbridge.studio",
    contactName: "Maya",
    location: "Portland & London",
    copyright: "© 2026 Northbridge Studio",
  },
  nav: {
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "Work", href: "#work" },
      { label: "Services", href: "#services" },
    ] satisfies NavLink[],
    ctaLabel: "Talk to us",
  },
  hero: {
    headlinePrefix: "Design-led websites that",
    headlineHighlight: "earn trust",
    headlineSuffix: "in the first scroll",
    subheading:
      "We partner with product teams and founders to craft custom marketing sites with sharp hierarchy, calm motion, and production-ready code.",
    primaryCta: "Talk to Maya",
    secondaryCta: "Explore our work",
    imageSrc: "/images/hero-alpine.jpg",
    imageAlt: "Misty alpine mountain ridge at first light fading into soft neutral sky",
  },
  clientsLabel: "Some of the companies we've worked with",
  clients: [
    { id: "kestrel", name: "Kestrel", category: "Hardware & audio" },
    { id: "boreal", name: "Boreal", category: "Cloud infrastructure" },
    { id: "cairn", name: "Cairn", category: "Developer tools" },
    { id: "sable", name: "Sable", category: "Creative platform" },
  ] satisfies ClientMark[],
  process: {
    heading: "A process tuned for momentum",
    description:
      "Design, build, polish, and stay in sync. Nothing gets lost between Figma and production.",
    stages: [
      {
        id: "designing",
        number: "1",
        title: "Designing",
        description:
          "Shared Figma files with live exploration, component specs, and rapid visual direction.",
        badgeColor: "accent",
      },
      {
        id: "development",
        number: "2",
        title: "Development",
        description:
          "Clean Next.js, React, and Tailwind builds engineered for Core Web Vitals and long-term care.",
        badgeColor: "amber",
      },
      {
        id: "microinteractions",
        number: "3",
        title: "Microinteractions",
        description:
          "Tactile spring physics, hover responses, and motion tuned to support clarity without noise.",
        badgeColor: "emerald",
      },
      {
        id: "communication",
        number: "4",
        title: "Communication",
        description:
          "A dedicated Slack channel with async previews every day so you always know what shipped.",
        badgeColor: "neutral",
      },
    ] satisfies ProcessStage[],
  },
  work: {
    heading: "We've built sites for teams pushing their category forward.",
    items: [
      {
        id: "kestrel-audio",
        title: "Flagship Launch Site",
        client: "Kestrel Audio",
        category: "Product Launch",
        year: "2026",
        image: "/images/work-1.jpg",
        imageAlt: "Kestrel Audio minimalist hardware launch website preview",
        summary:
          "A calm, high-contrast marketing site for Kestrel's reference desktop monitors with interactive acoustic specs.",
        challenge:
          "Translate deep industrial design and studio-grade audio engineering into an approachable online launch experience.",
        solution:
          "We paired editorial typography with lightweight scroll choreography and instant spec comparisons across desktop and mobile.",
        deliverables: ["Art Direction", "Design System", "Next.js Build", "Motion Tuning"],
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
        metricLabel: "Waitlist conversion",
        metricValue: "+48%",
        liveUrl: "#contact",
      },
      {
        id: "boreal-cloud",
        title: "Developer Platform Rebrand",
        client: "Boreal Cloud",
        category: "Web Platform",
        year: "2026",
        image: "/images/work-2.jpg",
        imageAlt: "Boreal Cloud developer platform web interface preview",
        summary:
          "A complete visual repositioning and multi-page documentation hub for a distributed compute startup.",
        challenge:
          "Unify marketing narratives and technical product proof without slowing down page load performance.",
        solution:
          "Structured an architectural grid language backed by reusable UI cards, crisp syntax visuals, and clear pricing tiers.",
        deliverables: ["Brand Refresh", "Marketing Site", "Component Library", "SEO Setup"],
        stack: ["Next.js", "React 19", "Tailwind v4", "MDX"],
        metricLabel: "Lighthouse score",
        metricValue: "99/100",
        liveUrl: "#contact",
      },
      {
        id: "cairn-labs",
        title: "Series A Narrative Site",
        client: "Cairn Labs",
        category: "One Pager",
        year: "2025",
        image: "/images/work-3.jpg",
        imageAlt: "Cairn Labs Series A landing page design showcase",
        summary:
          "A focused launch page shipped in ten days ahead of Cairn's Series A announcement and enterprise outbound push.",
        challenge:
          "Stand out in a crowded AI workflow category with credible product demos instead of abstract stock illustrations.",
        solution:
          "Built live interactive UI scenes inside the landing flow so buyers immediately grasped the workflow.",
        deliverables: ["Copywriting", "Interactive Scenes", "One-Page Build", "Analytics"],
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
        metricLabel: "Time to launch",
        metricValue: "10 days",
        liveUrl: "#contact",
      },
      {
        id: "sable-studio",
        title: "Editorial Commerce Experience",
        client: "Sable Studio",
        category: "Company Site",
        year: "2025",
        image: "/images/work-4.jpg",
        imageAlt: "Sable Studio editorial website layout preview",
        summary:
          "A typography-first studio showcase and template storefront built for effortless content updates.",
        challenge:
          "Balance generous whitespace and subtle motion with rapid browsing across dozens of collections.",
        solution:
          "Crafted a responsive grid system with consistent frame gutters, instant filtering, and accessible modal previews.",
        deliverables: ["UX Architecture", "Visual Design", "Frontend Engineering", "CMS Schema"],
        stack: ["Next.js", "React 19", "Tailwind CSS", "TypeScript"],
        metricLabel: "Avg. session depth",
        metricValue: "3.4x",
        liveUrl: "#contact",
      },
    ] satisfies WorkItem[],
  },
  spotlight: {
    featured: {
      id: "daniel-cho",
      quote:
        "Northbridge turned a vague notion of our positioning into the sharpest site in our category. Every detail—down to spacing, copy rhythm, and spring easing—felt deliberate from day one.",
      author: "Daniel Cho",
      role: "Head of Product",
      company: "Orbit Inference",
      initials: "DC",
      avatarBg: "#1e3a8a",
    } satisfies Testimonial,
    supporting: [
      {
        id: "marcus-chen",
        quote: "Fastest design-to-production loop we've experienced. Zero handoff drift.",
        author: "Marcus Chen",
        role: "CTO",
        company: "Harbor Labs",
        initials: "MC",
        avatarBg: "#0f766e",
      },
      {
        id: "kenji-sato",
        quote: "Enterprise prospects regularly mention the site on our first discovery call.",
        author: "Kenji Sato",
        role: "Founder",
        company: "Parallax AI",
        initials: "KS",
        avatarBg: "#374151",
      },
      {
        id: "elena-vargas",
        quote: "Maya kept us updated every afternoon with clickable preview links. Total calm.",
        author: "Elena Vargas",
        role: "Founder",
        company: "Northline",
        initials: "EV",
        avatarBg: "#9a3412",
      },
      {
        id: "sofia-almeida",
        quote: "Clean code our internal engineers were genuinely happy to inherit.",
        author: "Sofia Almeida",
        role: "Founder",
        company: "Atelier Peak",
        initials: "SA",
        avatarBg: "#4338ca",
      },
    ] satisfies Testimonial[],
  },
  wall: {
    items: [
      {
        id: "priya-nair",
        quote: "They nailed the hierarchy on the very first wireframe review.",
        author: "Priya Nair",
        role: "President",
        company: "Cobalt Analytics",
        initials: "PN",
        avatarBg: "#1d4ed8",
      },
      {
        id: "jonas-keller",
        quote: "Our demo requests jumped the week the new One Pager went live.",
        author: "Jonas Keller",
        role: "CMO",
        company: "Fieldwork",
        initials: "JK",
        avatarBg: "#047857",
      },
      {
        id: "amelia-brooks",
        quote: "Rare mix of sharp visual taste and real frontend engineering depth.",
        author: "Amelia Brooks",
        role: "Founder",
        company: "Signal Grove",
        initials: "AB",
        avatarBg: "#b45309",
      },
      {
        id: "tomas-lind",
        quote: "Transparent scope, zero billing surprises, and shipped ahead of schedule.",
        author: "Tomas Lind",
        role: "Product Lead",
        company: "Latticeware",
        initials: "TL",
        avatarBg: "#334155",
      },
      {
        id: "riley-quinn",
        quote: "Every microinteraction feels natural instead of flashy for the sake of it.",
        author: "Riley Quinn",
        role: "Founder",
        company: "Cedar App",
        initials: "RQ",
        avatarBg: "#6d28d9",
      },
    ] satisfies Testimonial[],
  },
  services: {
    headlinePrefix: "We take care of things",
    headlineHighlight: "from start to finish",
    bentoCards: [
      {
        id: "web-design-dev",
        title: "Web and App Design & Development",
        description:
          "From initial wireframes in Figma to responsive, production-ready Next.js builds.",
      },
      {
        id: "microinteractions",
        title: "Microinteractions and 3D",
        description:
          "Thoughtful state transitions, spring curves, and tactile feedback that make interfaces feel alive.",
      },
      {
        id: "copy-seo",
        title: "Copywriting and SEO",
        description:
          "Clear product positioning, structured metadata, and semantic markup built to rank and convert.",
      },
      {
        id: "consultation",
        title: "Consultation and Strategy",
        description:
          "Direct partnership with senior designers and engineers—no account layers or slow handoffs.",
      },
    ] satisfies ServiceBentoCard[],
    banner: {
      title: "Anything and everything web",
      description:
        "Deployments, hosting, performance audits, design systems, and ongoing iteration handled cleanly under one roof.",
      trustLabel: "Trusted by 40+ product teams worldwide",
      avatarInitials: ["DC", "MC", "KS", "EV", "PN"],
    },
    capabilities: [
      {
        id: "cap-design-dev",
        icon: "layout",
        title: "Web design and development",
        description: "End-to-end visual direction paired with clean, maintainable frontend code.",
      },
      {
        id: "cap-responsive",
        icon: "smartphone",
        title: "Mobile responsive",
        description: "Layouts tuned carefully for phones, tablets, laptops, and ultra-wide displays.",
      },
      {
        id: "cap-theming",
        icon: "contrast",
        title: "Accent & font theming",
        description: "Tokenized CSS variables so brands can adapt type and color systems effortlessly.",
      },
      {
        id: "cap-stack",
        icon: "layers",
        title: "Latest tech stack",
        description: "Built on Next.js App Router, React 19, TypeScript, Tailwind v4, and Motion.",
      },
      {
        id: "cap-updates",
        icon: "message-square",
        title: "Regular updates and communication",
        description: "Short daily async check-ins and shareable preview links throughout every sprint.",
      },
      {
        id: "cap-future",
        icon: "sparkles",
        title: "Future updates and improvements",
        description: "Modular components your team can expand cleanly long after launch day.",
      },
    ] satisfies ServiceCapability[],
  },
  pricing: {
    headlinePrefix: "Straightforward, one-time pricing that",
    headlineHighlight: "works for you",
    headlineSuffix: "and your business.",
    packages: [
      {
        id: "one-pager",
        name: "One Pager",
        price: "$2,500",
        priceNote: "one-time payment",
        features: [
          { label: "Single custom landing page" },
          { label: "Next.js, React & Tailwind CSS build" },
          { label: "2 rounds of focused revisions" },
          { label: "Delivered in 1–2 weeks" },
          { label: "SEO setup, hosting & deployment" },
          { label: "Private Slack channel (24h response)" },
          { label: "Additional pages available", badge: "+$1,000/page" },
        ],
        ctaLabel: "Start your landing page",
      },
      {
        id: "company-site",
        name: "Company Site",
        badge: "Most popular",
        featured: true,
        price: "$4,500",
        priceNote: "one-time payment",
        subLabel: "Everything in One Pager, plus",
        features: [
          { label: "Multi-page architecture", badge: "3–5 pages" },
          { label: "CMS & blog template integration" },
          { label: "3 rounds of focused revisions" },
          { label: "Delivered in 3–4 weeks" },
          { label: "Additional pages available", badge: "+$3,000/page" },
        ],
        ctaLabel: "Start your site",
      },
    ] satisfies StudioPackage[],
    footerNote: "Fixed scope, fixed price. No hourly billing, no surprises.",
    scheduleLabel: "Schedule a call",
    customWork: {
      title: "Custom work",
      description:
        "Need a complex web app, design system, or ongoing product partner? Reach out with your scope and timeline.",
      ctaLabel: "Talk to us",
    },
  },
  faqs: {
    heading: "Have questions? Browse through our FAQs to find the answers you need.",
    headlinePrefix: "Have questions? Browse through our",
    headlineHighlight: "FAQs",
    headlineSuffix: "to find the answers you need.",
    items: [
      {
        id: "faq-stack",
        question: "What stack do you use for coding?",
        answer:
          "We build primarily with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, and Motion for React. For projects that need a backend or content layer, we pair cleanly with Node.js, PostgreSQL, or headless CMS options.",
      },
      {
        id: "faq-support",
        question: "How do I reach you for support?",
        answer:
          "From day one we invite your team to a shared Slack channel where you work directly with the designer and engineer building your site—typically with responses inside 24 hours.",
      },
      {
        id: "faq-why",
        question: "Why should I choose your team for my project?",
        answer:
          "You work directly with senior practitioners rather than getting handed off to junior teams. That keeps visual quality high, communication direct, and timelines tight.",
      },
      {
        id: "faq-progress",
        question: "How do you communicate progress during a project?",
        answer:
          "We post concise async updates with live preview URLs as milestones land, so you can click through real pages in your browser instead of waiting weeks for a static deck.",
      },
      {
        id: "faq-changes",
        question: "What happens if I need changes after delivery?",
        answer:
          "Every package includes structured revision rounds before launch. After handoff, you own the full repository and can either iterate internally or book a focused follow-up sprint with us.",
      },
      {
        id: "faq-custom",
        question: "Do you offer custom solutions or only predefined packages?",
        answer:
          "One Pager and Company Site cover most marketing launches cleanly, but we regularly scope custom engagements for larger product sites, interactive web apps, and design systems.",
      },
    ] satisfies FaqItem[],
    promptPrefix: "Didn't find your answer?",
    chatLabel: "Chat with Maya Here",
    copyEmailLabel: "Copy Maya's Email Address",
  },
  contact: {
    heading: "Let's get your website built and deployed in no time.",
    headlinePrefix: "Let's get your website",
    headlineHighlight: "built and deployed",
    headlineSuffix: "in no time.",
    primaryCta: "Talk to Maya",
    secondaryCta: "Explore our pricing",
  },
  footer: {
    groups: [
      {
        title: "Company",
        links: [
          { label: "Work", href: "#work" },
          { label: "Services", href: "#services" },
          { label: "Pricing", href: "#pricing" },
        ],
      },
      {
        title: "Products",
        links: [
          { label: "UI Kit", href: "#services" },
          { label: "Templates", href: "#work" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: "#contact" },
          { label: "Terms", href: "#contact" },
          { label: "Refund", href: "#pricing" },
        ],
      },
    ] satisfies FooterGroup[],
    socials: [
      { label: "X", href: "https://x.com", icon: "x" as const },
      { label: "GitHub", href: "https://github.com", icon: "github" as const },
      { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" as const },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
