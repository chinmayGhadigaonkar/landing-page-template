# Design & Development Studio Template (Mainline) — Primary-Source Research

## 1. Overview & Primary Sources

The **Design & Development Studio Template** by Aceternity UI is a single-page agency showcase template branded as **Mainline Studio**. It is built around a crisp, architectural light-mode layout framed by dotted/dashed vertical rails and subtle diagonal-hatch side gutters.

| Field | Value |
| --- | --- |
| **Template Name** | Design & Development Studio Template (`Mainline Studio` in live demo) |
| **Official Listing URL** | [ui.aceternity.com/templates/design-development-studio-template](https://ui.aceternity.com/templates/design-development-studio-template) |
| **Aceternity Preview URL** | [ui.aceternity.com/template-preview/design-development-studio-template](https://ui.aceternity.com/template-preview/design-development-studio-template) |
| **Metadata `previewLink` (Broken)** | `https://design-development-studio-template-acetern.vercel.app` (returned HTTP `404 DEPLOYMENT_NOT_FOUND` on fetch) |
| **Working Live Demo URL** | [design-development-studio-template.vercel.app](https://design-development-studio-template.vercel.app/) (HTTP `200`, Next.js prerendered HTML, ~257 KB) |
| **Price (Listed)** | $79 USD standalone (with `LAUNCH25` discount code noted in page metadata) or via Aceternity UI Pro |
| **Listed Tech Stack** | Next.js (listing notes Next.js 16 in title / Next.js 15 in description), React 19, Tailwind CSS 4.0+, TypeScript, Motion for React (`framer-motion`), MDX |
| **Official Screenshot Assets** | [Shot 1 (Hero)](https://assets.aceternity.com/templates/design-development-studio-1.webp), [Shot 2 (Process)](https://assets.aceternity.com/templates/design-development-studio-2.webp), [Shot 3 (Services)](https://assets.aceternity.com/templates/design-development-studio-3.webp), [Shot 4 (Pricing)](https://assets.aceternity.com/templates/design-development-studio-4.webp) |
| **Pages / Routes** | Single-page application (`/`) with hash-anchor sections: `#home`, `#process`, `#work`, `#spotlight`, `#wall`, `#services`, `#pricing`, `#faqs`, `#contact` |

---

## 2. Section-by-Section Breakdown

### 0. Floating Theme / Navigation Pill (Global Overlay)
- **Visual placement:** Bottom-center floating dark pill (`#171717`-style surface) visible across screenshots ([Shot 1](https://assets.aceternity.com/templates/design-development-studio-1.webp)).
- **Controls (verified from DOM):** Three segmented controls — `Geist` (font switcher button), `Home` (section label/indicator), and `Brand` (accent color switcher button with blue dot).

### 1. Top Navigation Bar (`<nav>`)
- **Layout:** Floating centered container (`max-w-3xl mx-auto absolute inset-x-4 md:inset-x-0 top-4 md:top-8 z-200`) overlaying the hero mountain backdrop. Divided into 3 subtle compartments separated by dotted vertical dividers.
- **Left:** Brand wordmark link (`Mainline` → `/`).
- **Center:** Horizontal nav links separated by small blue dot markers — `Pricing` (`/#pricing`), `Work` (`/#work`), `Services` (`/#services`).
- **Right:** Primary blue CTA button (`Talk to us`), plus mobile menu toggle button (`aria-label="Toggle menu"`).

### 2. Hero & Client Logo Bar (`#home`)
- **Background:** Full-bleed photographic alpine/mountain peak image (`https://assets.aceternity.com/components/parallax-hero-images-2.webp`) fading smoothly downward into the neutral off-white page surface ([Shot 1](https://assets.aceternity.com/templates/design-development-studio-1.webp)).
- **Typography & Copy Role:** Centered `<h1>` (`font-display text-2xl md:text-4xl font-semibold tracking-tight leading-snug text-neutral-700`): *"Design-led websites that **earn trust** in the first scroll"*, where `earn trust` sits inside a solid brand-blue highlight block with white text.
- **Subheading:** Centered concise positioning paragraph describing custom sites, hierarchy, motion, and production performance.
- **CTAs:** Two side-by-side buttons:
  1. Primary blue button: `Talk to Ava` (includes small rounded avatar thumbnail inside the button).
  2. Secondary bordered light button: `Explore our work` (links to `/#work`).
- **Social Proof / Logo Row:** Centered micro-heading (*"Some of the companies we've worked with"*) above a 4-item horizontal row of monochrome icon tiles + name + short category subtitle:
  - `Apple` — *Consumer tech* (`/icons/apple.svg`)
  - `Google` — *Search & cloud* (`/icons/google.svg`)
  - `Messenger` — *Messaging* (`/icons/messenger.svg`)
  - `Snapchat` — *Social* (`/icons/snapchat.svg`)

### 3. Process Section (`#process`)
- **Header:** Left-aligned `<h2>` (*"A process tuned for momentum"*) + muted short description (*"Design, build, polish, and stay in sync. Nothing gets lost in the handoff."*).
- **Layout:** 2×2 architectural bento grid framed by dotted dividers and subtle diagonal-hatch gutters ([Shot 2](https://assets.aceternity.com/templates/design-development-studio-2.webp)). Each cell pairs a rich interactive/mocked UI visual above a numbered badge (`1`–`4`, blue/yellow/etc.) + concise inline heading and description:
  1. **Designing** — Mocked Figma-like workspace canvas (`Agency v2.2`, page list, artboards, collaborative `Ava` cursor).
  2. **Development** — Minimal white device/laptop preview showing a crisp site layout with tech/performance emphasis.
  3. **Microinteractions** — Interactive slider card demonstrating spring/motion tuning (`AirPods Pro` / motion cost copy + segmented dark slider bar).
  4. **Communication** — Simulated `#daily-updates` Slack-style chat thread between `Alex` and `Ava`, complete with a Vercel preview link card (`Preview · hero-spring-v3`), live indicator, and input field (`#daily-updates-message`).

### 4. Selected Work / Case Studies (`#work`)
- **Header:** Centered `<h2>` (*"We've worked with some of the best companies around the world."*).
- **Content:** Showcase band using Aceternity template/component preview imagery (`hero-2.webp`, `hero-3.webp`, `productized-agency-5.webp`, `shader-1.webp`, `multi-illustration-bento.webp`, `features-with-isometric-blocks.webp`, `feature-section-with-horizontal-skeletons.webp`, `feature-section-with-vertical-grids.webp`).
- **Note:** This section sits between the Process screenshot ([Shot 2](https://assets.aceternity.com/templates/design-development-studio-2.webp)) and Services screenshot ([Shot 3](https://assets.aceternity.com/templates/design-development-studio-3.webp)), so exact visual card arrangement was not captured in the 4 official marketing screenshots (see Verification Notes).

### 5. Testimonials — Spotlight (`#spotlight`) & Wall (`#wall`)
- **Spotlight (`#spotlight`):** Features a prominent quote block from `Orbit Inference` (`Daniel Cho`, Head of Product) paired with shorter surrounding quotes:
  - `Marcus Chen` — CTO at Harbor Labs
  - `Kenji Sato` — Founder / CTO at Parallax AI
  - `Elena Vargas` — Founder at Northline
  - `Sofia Almeida` — Founder at Atelier Peak
- **Wall (`#wall`):** Compact multi-card testimonial grid with avatar thumbnails (`avatars/1.webp`–`9.webp`), short punchy quotes, and `<footer>` attributions:
  - `Priya Nair` — President at Cobalt Analytics
  - `Jonas Keller` — CMO at Fieldwork
  - `Amelia Brooks` — Founder at Signal Grove
  - `Latticeware` (Product Lead)
  - `Riley Quinn` — Founder at Cedar App

### 6. Services & Capabilities (`#services`)
- **Header:** Centered `<h2>` (*"We take care of things **from start to finish**"*) with `from start to finish` highlighted in solid brand blue with white text ([Shot 3](https://assets.aceternity.com/templates/design-development-studio-3.webp)).
- **Top Bento Grid (2×2 large visual cards):** Rounded neutral cards hosting miniature interactive UI scenes:
  1. **Web and App Design & Development** — Mini browser frame with interactive tab switcher (`Mainline — Crafting high-perf…` / `Home — Figma`) displaying a scaled-down hero preview.
  2. **Microinteractions and 3D** — Realistic iPhone lock-screen mockup with stacked push notifications (`Ava: Pushed to prod`, `Vercel: Deployed!!`).
  3. **Copywriting and SEO** — Stylized keyboard (`keyboard-2.webp`) behind a floating AI-prompt card (`Ask me anything...`) with simulated answer + citations.
  4. **Consultation and Strategy** — Video-call card featuring `webcam-person.webp` with mute/camera/end-call controls and a corner avatar PiP.
- **Full-Width Banner Card:** *"Anything and everything web"* covering deployments, hosting, maintenance, revisions, and design systems, paired with overlapping circular avatar stack (*"Trusted by 100+ companies worldwide"*).
- **Lower 6-Item Capability Grid:** Icon + compact `<h3>` (`text-base font-medium font-display`) + 1–2 line summary:
  - Web design and development
  - Mobile Responsive
  - Dark and Light Mode
  - Latest Tech Stack
  - Regular updates and communication
  - Future updates and improvements

### 7. Pricing (`#pricing`)
- **Header:** Centered `<h2>` (*"Straightforward, one-time pricing that **works for you** and your business."*) with `works for you` in the signature blue highlight box ([Shot 4](https://assets.aceternity.com/templates/design-development-studio-4.webp)).
- **Two-Column Tier Cards (Zero-gap split inside dotted container):**
  - **One Pager** (White surface): *"Starts at $2,500 one-time payment"*, 7 checkmarked deliverables (single landing page, custom React/Next/Tailwind build, 2 revisions, 1–2 weeks, SEO/hosting/deployment, 24h private channel support, +$3,000 extra page add-on), full-width blue bottom button (`Start your landing page`).
  - **Company Site** (Solid saturated brand-blue surface with white text, `Most popular` pill badge): *"Starts at $4,500 one-time payment"*, *"Everything in One Pager, plus"* 5 items (3–5 pages badge, CMS + blog template, 3 revisions, 3–4 weeks, +$3,000 extra page add-on), full-width blue bottom button (`Start your site`).
- **Footer Note:** Centered assurance copy (*"Fixed scope, fixed price. No hourly billing, no surprises."*) with `Schedule a call` button and copy-to-clipboard email button (`hello@mainline.studio`).
- **Custom Work Strip:** Single horizontal bordered card below pricing with heading `Custom work`, brief paragraph, inline email button, and right-aligned blue `Talk to us` button.

### 8. FAQs (`#faqs`)
- **Header:** Centered `<h2>` (*"Have questions? Browse through our FAQs to find the answers you need."*).
- **Items (6 Q&As verified from HTML):**
  1. *What stack do you use for coding?* (Next.js, Tailwind CSS, React, TypeScript, Node.js, PostgreSQL)
  2. *How do I reach you for support?* (Shared Slack channel from day one)
  3. *Why should I choose your team for my project?*
  4. *How do you communicate progress during a project?*
  5. *What happens if I need changes after delivery?*
  6. *Do you offer custom solutions or only predefined packages?*
- **Bottom Prompt:** *"Didn't find your answer? **Chat with Ava Here** or **Copy Ava's Email Address**."* (both interactive buttons).

### 9. Closing CTA (`#contact`) & Footer (`<footer>`)
- **Closing CTA:** Centered `<h2>` (*"Let's get your website built and deployed in no time."*) inside a bordered band (`min-h-40`), followed by two buttons: `Talk to Ava` and `Explore our pricing` (`/#pricing`).
- **Footer:** Brand mark (`Mainline`) + tagline, 3 link columns — `Company` (`Work`, `Services`, `Pricing`), `Products` (`UI Kit`, `Templates`), `Legal` (`Privacy`, `Terms`, `Refund`) — social icon links, `© 2026 Mainline Studio`, and `hello@mainline.studio`.

---

## 3. Design System Observations

All CSS tokens below were extracted directly from the live demo stylesheet bundle (`/_next/static/chunks/0g577.fkpf.fx.css` and `/_next/static/chunks/10qu2epe7tj3~.css`).

### Color Tokens & Surfaces
- **Theme Mode:** Light mode only in the live CSS bundle (`0` `.dark` selector rules found), even though one capability card mentions "Dark and Light Mode" as a studio offering.
- **Brand / Accent Palette:**
  - `--primary-color: #2667ff` (Signature electric cobalt blue — used for highlight text spans, primary buttons, active pricing card background, nav separator dots)
  - `--secondary-color: #3f8efc` (Gradient stop / hover accent)
  - `--tertiary-color: #2176ff` (Gradient stop / surface accent)
- **Foreground & Neutral Surfaces:**
  - `--foreground-color: var(--color-neutral-800)` (`#262626`)
  - Headings use `text-neutral-700` (`#404040`) and `text-foreground`; muted copy sits in `neutral-500`–`neutral-600`.
  - Background is a soft neutral off-white (`neutral-50`/`#f5f5f5`-range aesthetic) with pure `#ffffff` elevated cards (e.g., One Pager pricing card, chat bubbles, mock frames).
- **Structural Borders & Hatch Pattern:**
  - Full-height vertical dotted/dashed guide rails (`border-dotted` / `border-dashed`) frame the main `72rem` container (`max-w-[calc(72rem-6px)]` / `max-w-[calc(72rem-8px)]`).
  - Side gutters and section dividers use CSS diagonal line hatches:
    `repeating-linear-gradient(315deg, var(--pattern-fg) 0, var(--pattern-fg) 1px, transparent 0, transparent 50%)`
    and `-315deg`, with `--pattern-fg` set to `color-gray-950/5` or `/2` per section.

### Typography
Loaded via `next/font/google` CSS variables on `<html>`:
- **`--display-font`:** `var(--font-geist)` (**Geist**) — headings, nav, display UI.
- **`--body-font`:** `var(--font-inter)` (**Inter**) — body copy (`font-body antialiased` on `<body>`).
- **`--alternative-font`:** `var(--font-schibsted-grotesk)` (**Schibsted Grotesk**) — alternate font loaded for the font switcher.
- **`--mono-font`:** `var(--font-geist-mono)` (**Geist Mono**) — code/technical labels.

**Verified Scale & Rhythm:**
- Hero `<h1>`: `text-2xl md:text-4xl font-semibold tracking-tight leading-snug text-balance` (`max-w-[40ch] md:max-w-[45ch]`).
- Section `<h2>`: `text-xl md:text-2xl font-semibold tracking-tight text-balance` (`max-w-[40ch] md:max-w-[35ch]`).
- Feature/Card `<h3>`: `text-base` to `text-lg font-medium font-display`.
- Pricing Tier `<h3>`: `text-xl font-medium`.
- Architectural blue text highlight: Inline `<span>` with `--primary-color` background and white text used consistently in Hero, Services, and Pricing headlines as the brand's signature visual motif.

---

## 4. Motion & Interactivity

### Verified from Live Source (HTML / CSS / JS Bundles)
- **Motion Library:** Motion for React / `framer-motion` is listed in the tech stack and confirmed in the main JS chunk (`useScroll` reference present in `/_next/static/chunks/0i~7pyilvwz5e.js`).
- **CSS Keyframes Present:** `@keyframes spin`, `@keyframes ping`, `@keyframes pulse`, and `@keyframes cell-ripple` (subtle background grid/cell ripple effect).
- **Interactive Controls & Micro-UIs:**
  - **Bottom Floating Switcher:** `Geist` (font switcher) and `Brand` (color theme switcher) buttons.
  - **Navbar Mobile Drawer:** `Toggle menu` button.
  - **Process #3 (Microinteractions):** Interactive motion slider card.
  - **Process #4 (Communication):** Live-looking chat composer (`#daily-updates-message` input + `Send message` button).
  - **Services #1 (Mini Browser):** Two clickable tab buttons (`Mainline — Crafting high-perf…` and `Home — Figma`).
  - **Pricing & FAQ Clipboard Actions:** Buttons with `aria-label="Copy hello@mainline.studio to clipboard"` and `aria-label="Schedule a call"`.
  - **Hero / CTA Lead Actions:** Repeated `Talk to Ava` / `Talk to us` buttons (likely opening a modal/dialog or contact drawer).

### Inferred / Requires Live Browser Verification
- Exact scroll-linked parallax speed/transforms on the hero mountain photo and `#work` showcase cards.
- Exact easing curves, spring stiffness/damping values, and hover transitions on bento cards and buttons.
- Transition animation between `Geist` / `Schibsted Grotesk` fonts and `Brand` color presets in the floating bottom switcher.
- Whether the `Talk to Ava` button opens a chat widget, contact modal, or booking popover.
- Whether `#faqs` items are static open cards or collapsible accordions (all 6 answers are present in prerendered HTML).

---

## 5. Verification Notes & Gaps

1. **Broken Official `previewLink`:** The Aceternity detail page metadata lists `https://design-development-studio-template-acetern.vercel.app`, which returns HTTP `404 DEPLOYMENT_NOT_FOUND`. The active live demo is hosted at [https://design-development-studio-template.vercel.app/](https://design-development-studio-template.vercel.app/).
2. **No Anti-Bot / CAPTCHA Blocks:** All fetched URLs (`ui.aceternity.com` listing & preview, `assets.aceternity.com` screenshots, and `design-development-studio-template.vercel.app`) returned HTTP `200` with no challenge gates.
3. **Visual Gaps to Inspect in a Browser:**
   - The `#work` gallery, `#spotlight` / `#wall` testimonial layouts, `#faqs`, `#contact`, and `<footer>` are **not** shown in the 4 official marketing screenshots; inspect them visually at desktop and mobile viewports.
   - Verify the runtime behavior of the floating bottom `Geist | Home | Brand` switcher (which exact color palettes and font pairings it toggles).
   - Verify the `Talk to Ava` / `Start your site` / `Schedule a call` button interactions (modal, inline chat, or external link).
   - Verify responsive mobile layouts for the dotted guide rails, 2×2 bento cards, and pricing comparison stack.
4. **No Proprietary Code Copied:** This document summarizes structure, design tokens, roles, and publicly visible assets/copy from primary sources only.
