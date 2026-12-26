# Design & Development Studio Landing Page Template

A responsive, light-mode Next.js landing page template inspired by Aceternity UI's **Design & Development Studio Template**, customized with self-contained assets, live interactive UI scenes, and a single replaceable content config.

## What We Built

- **Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion for React (`motion`), and Lucide icons.
- **Architectural Frame & Theme System:** Continuous dotted vertical rails, **Geist** / **Inter** / **Schibsted Grotesk** / **Geist Mono** via `next/font/google`, light-mode CSS theme tokens, signature inline highlight blocks, and a bottom-center **Floating Theme Switcher** (display font + 4 accent presets persisted in `localStorage` + live scroll-progress ring & active section indicator).
- **9 Complete Sections:**
  1. **Navbar & Hero (`#home`):** Floating `max-w-3xl` navbar, alpine mountain backdrop with scroll parallax and mist fade, double-ring gradient CTA with hover sheen and press feedback, and 4 custom monochrome SVG client marks inside bevel-ring tiles.
  2. **Process (`#process`):** 2×2 bento grid with 4 interactive **Mocked UI Scenes** — Figma-style canvas, minimal device preview, interactive spring-physics slider, and a working `#daily-updates` chat composer.
  3. **Work (`#work`):** Horizontal preview filmstrip with a floating center showcase card that opens a keyboard-accessible **Case Study Preview** modal.
  4. **Spotlight & Wall (`#spotlight`, `#wall`):** 3-column symmetric spotlight layout with a centered accent-gradient featured quote card, followed by a clean 2×2 client quote grid.
  5. **Services (`#services`):** 2×2 bento of interactive **Mocked UI Scenes** (tabbed mini-browser, phone notification stack, AI/SEO prompt card, video call card), full-width banner, and borderless 3×2 capability grid.
  6. **Pricing (`#pricing`):** Edge-to-edge split **Studio Packages** (`One Pager` / `Company Site`) with flush bottom gradient CTA bars, copyable email button, and `Custom work` strip.
  7. **FAQs (`#faqs`):** Open 2-column grid of 6 Q&As with square accent icon badges and inquiry/copy-email prompt links.
  8. **Contact CTA (`#contact`):** Closing headline with project preview mosaic peeking from the left and right edges.
  9. **Footer:** Brand wordmark, tagline, copyable email pill, grouped links, socials, and clearance for the floating switcher.
- **Interactive Overlays & Accessibility:** Tier-aware **Inquiry Modal** (client-side validation, confirmation state, focus trap/restore, `Escape` dismissal), clipboard toast confirmations, full keyboard/ARIA support, and `reducedMotion="user"` compliance.
- **Single Source of Truth:** All brand details, copy, packages, testimonials, and FAQs live in [src/content/site.ts](src/content/site.ts).

## Project Docs

- Research notes: [docs/research/design-development-studio-template.md](docs/research/design-development-studio-template.md)
- Domain glossary: [GLOSSARY.md](GLOSSARY.md)
- Spec & tickets: [.scratch/studio-landing-page/](.scratch/studio-landing-page/)

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run start
```
