---
label: ready-for-agent
status: draft
---

# Design & Development Studio Landing Page Spec

## Problem Statement

A design and development studio needs a high-craft, single-page marketing website modeled after Aceternity UI's **Design & Development Studio Template** (`Mainline Studio`), built with clean, self-contained code and assets so it can be deployed independently and rebranded effortlessly without third-party trademarks, hotlinked demo media, or proprietary template copy.

## Solution

Deliver a responsive, light-mode single-page Next.js application framed in an **Architectural Frame** (continuous dotted/dashed vertical guide rails and subtle diagonal-hatch side gutters) that reproduces the template's exact structural rhythm, visual hierarchy, typography, and interactive polish. All brand identity, copy, testimonials, **Studio Packages**, work items, and FAQs live in a single replaceable **Site Content Config**. Visitors can explore live **Mocked UI Scenes**, filter/preview case studies, switch display font and accent palettes via a **Floating Theme Switcher**, copy the studio email with toast feedback, and submit inquiries through a tier-aware **Inquiry Modal**.

## User Stories

1. As a prospective client, I want to land on a full-bleed alpine hero with a clear headline featuring an accent-colored **Highlight Phrase**, so that I immediately understand the studio's positioning and trust its visual craft.
2. As a prospective client, I want to see primary and secondary hero actions ("Talk to Ava" and "Explore our work"), so that I can either start a conversation or jump straight to the portfolio.
3. As a prospective client, I want to see a floating centered top navigation bar with the studio wordmark, anchor links (`Pricing`, `Work`, `Services`) separated by accent dots, and a CTA button, so that I can navigate between sections effortlessly from the top of the page.
4. As a mobile visitor, I want a collapsible navigation drawer triggered by a menu button, so that navigation stays clean and usable on narrow screens.
5. As a prospective client, I want to see a row of monochrome partner/client marks with category labels beneath the hero, so that I get immediate social proof without visual clutter.
6. As a prospective client, I want to explore a 2×2 **Process** bento grid with four numbered stages (`Designing`, `Development`, `Microinteractions`, `Communication`), so that I understand how the studio moves a project from kickoff to launch.
7. As a prospective client, I want to interact with the **Microinteractions** motion slider **Mocked UI Scene**, so that I can feel the studio's attention to spring and interaction tuning firsthand.
8. As a prospective client, I want to type and submit a simulated message inside the **Communication** daily-updates chat **Mocked UI Scene**, so that I experience the studio's async update workflow.
9. As a prospective client, I want to see a visual **Work** showcase grid of recent projects, so that I can evaluate the studio's design and engineering output.
10. As a prospective client, I want to click any project in the **Work** showcase to open a **Case Study Preview** modal showing scope, stack, summary, and preview imagery, so that I can inspect project details without leaving the page.
11. As a prospective client, I want to read a prominent **Spotlight** testimonial paired with supporting client quotes, so that I can gauge real client outcomes.
12. As a prospective client, I want to scan a compact **Wall** grid of client testimonials with avatars and roles, so that I see broad credibility across multiple industries.
13. As a prospective client, I want to explore a **Services** section with a headline **Highlight Phrase**, a 2×2 bento grid of rich **Mocked UI Scenes**, a full-width capability banner, and a 6-item capability grid, so that I understand the full end-to-end offering.
14. As a prospective client, I want to switch tabs inside the **Services** mini-browser **Mocked UI Scene**, so that I can interactively toggle between the live site preview and design view.
15. As a prospective client, I want to see simulated push notifications, an AI/SEO prompt card, and a consultation video-call **Mocked UI Scene**, so that each service pillar feels tangible rather than text-heavy.
16. As a prospective client, I want to compare two fixed-scope, one-time-priced **Studio Packages** (`One Pager` at `$2,500` and `Company Site` at `$4,500` highlighted in the active accent color with a `Most popular` badge), so that I can choose the right engagement tier with transparent pricing.
17. As a prospective client, I want to click a **Studio Package** CTA and have the **Inquiry Modal** open with that package pre-selected, so that I don't have to re-specify which tier I'm interested in.
18. As a prospective client, I want to read the `Custom work` horizontal strip below Pricing and initiate a custom inquiry, so that I know bespoke projects are also supported.
19. As a prospective client, I want to click any email address button to copy it to my clipboard and receive a clear toast confirmation, so that I can reach out via my own email client effortlessly.
20. As a prospective client, I want to expand and collapse **FAQ** accordion items smoothly (with the first item open by default), so that I can quickly find answers about stack, support, process, and post-launch changes.
21. As a prospective client, I want a clear closing CTA band (`#contact`) before the footer, so that I have a direct next step after reading the full page.
22. As a prospective client, I want a structured footer with brand mark, tagline, grouped links (`Company`, `Products`, `Legal`), social icons, copyright, and studio email, so that I can find secondary links and contact info.
23. As a visitor, I want a persistent bottom-center **Floating Theme Switcher** displaying the current active page section as I scroll, so that I always know where I am on the page.
24. As a visitor, I want to toggle the display font between **Geist** and **Schibsted Grotesk** and cycle between curated accent color presets (`Cobalt`, `Emerald`, `Amber`, `Ink`) from the **Floating Theme Switcher**, so that I can preview different typographic and brand expressions across every **Highlight Phrase**, button, dot divider, and active pricing card.
25. As a returning visitor, I want my selected display font and accent preset persisted in local storage, so that my preferences survive a page reload.
26. As a visitor who prefers reduced motion, I want animations and scroll-linked parallax to honor my operating system's reduced-motion setting, so that the site remains comfortable and accessible.
27. As a visitor using a keyboard or screen reader, I want dialogs, accordions, tabs, and navigation controls to use semantic elements, proper ARIA attributes, focus handling, and keyboard dismissal (`Escape`), so that the site is accessible.
28. As the studio owner, I want all branding, copy, navigation, client marks, work items, testimonials, **Studio Packages**, FAQs, and contact details isolated in a single **Site Content Config**, so that I can rebrand the entire site without hunting through component code.

## Implementation Decisions

- **Framework & Styling:** Scaffold a Next.js App Router project using React 19, TypeScript, Tailwind CSS v4, and Motion for React (`motion`). Load Geist, Inter, Schibsted Grotesk, and Geist Mono via Google Fonts variables attached to the root document element.
- **Architectural Layout System:** Build a reusable **Architectural Frame** shell that wraps the main content column with continuous vertical dotted/dashed guide rails, subtle diagonal-hatch side gutters (`315deg` / `-315deg` repeating linear gradients), and **Section Hatch Dividers** between major bands.
- **Theme Token Architecture:** Default to light mode only (matching the reference template). Expose `--primary-color`, `--secondary-color`, `--tertiary-color`, and `--display-font` as CSS custom properties on the root element so switching fonts or accent presets (`Cobalt #2667ff`, `Emerald #059669`, `Amber #ea580c`, `Ink #171717`) updates every **Highlight Phrase**, button, nav dot, and active **Studio Package** card instantaneously. Persist selections in local storage.
- **Single Site Content Config:** Centralize all studio identity (`Northbridge Studio`, `hello@northbridge.studio`), nav items, hero copy, client marks, process items, work showcase items, testimonials, service cards, **Studio Packages**, FAQs, and footer links in a single typed content configuration module.
- **Local Self-Contained Assets:** Store generated photographic assets (alpine hero landscape and clean work/studio previews) locally under public static assets, paired with custom monochrome SVG client marks. Do not hotlink Aceternity CDN URLs or use third-party trademarked logos.
- **Interactive Mocked UI Scenes:** Build all Process and Services visuals (Figma-style workspace canvas, device/laptop preview, interactive spring/motion slider, live `#daily-updates` chat composer, tabbed mini browser, iPhone lock-screen notification stack, AI/SEO prompt card, and video call card) as crisp React and Tailwind components rather than flat static images.
- **Overlays & Feedback:** Implement a unified **Inquiry Modal** (accepting an optional pre-selected **Studio Package**, validating inputs client-side, and showing a confirmation state), a **Case Study Preview** modal for the Work showcase, smooth animated FAQ accordions, and a lightweight clipboard-copy toast notification mechanism.
- **Motion Choreography:** Wrap the application in Motion's reduced-motion configuration (`reducedMotion="user"`). Apply subtle scroll-linked parallax to the hero background (`useScroll` + `useTransform`), tasteful spring micro-interactions on cards/controls, and an `IntersectionObserver`-backed active section tracker inside the **Floating Theme Switcher**.

## Testing Decisions

- **Highest-value seam:** Verify external, user-visible behavior at the rendered page / end-to-end UI level rather than testing internal component state or Tailwind class names.
- **What makes a good test:** Assertions should confirm observable outcomes (headings, **Highlight Phrases**, interactive state changes, ARIA state, clipboard feedback, local storage persistence, responsive layout integrity, and zero console/hydration errors).
- **Proposed test seams & checks:**
  1. **Production build & type check seam:** Ensure TypeScript compiles cleanly and the Next.js production build succeeds with zero errors.
  2. **End-to-end / browser behavior seam:** Verify on desktop and mobile viewports that:
     - All 9 sections and the **Floating Theme Switcher** render with no console errors, no broken local images, and no horizontal overflow.
     - Switching font and accent preset in the **Floating Theme Switcher** updates root CSS tokens and persists across reload.
     - Clicking a **Studio Package** CTA opens the **Inquiry Modal** with the correct package pre-selected; submitting a valid inquiry shows confirmation.
     - Clicking a project in `#work` opens the **Case Study Preview** modal and closes cleanly via close button or `Escape`.
     - FAQ accordions toggle expanded/collapsed state cleanly, with only the first item open initially.
     - Interactive **Mocked UI Scenes** respond to input (mini-browser tab switching, motion slider adjustment, chat message submission).
     - Copy-email buttons trigger confirmation feedback.
- **Prior art:** This is a greenfield repo with no existing test suite yet; start with build/type verification plus a headless browser verification pass (or Playwright smoke suite if desired).

## Out of Scope

- Backend API routes, database persistence, or real email delivery for the **Inquiry Modal** (client-side validation and confirmation state only).
- Dark mode theme toggle (kept light-mode only to match the reference template).
- Multi-page routing for blog posts, full case study pages, or legal document pages (footer legal/product links remain safe anchors/placeholders).
- Authentication, CMS integration, or analytics scripts.
- Reproducing proprietary verbatim copy, trademarks, or hotlinked media from Aceternity UI / Mainline Studio.

## Further Notes

- Primary-source reference: [design-development-studio-template.md](file:///home/chinmay/Desktop/Projects/Personal/landing_page/docs/research/design-development-studio-template.md).
- Domain vocabulary: [GLOSSARY.md](file:///home/chinmay/Desktop/Projects/Personal/landing_page/GLOSSARY.md).
- Note on Round 2 defaults: Round 1 decisions (Q1–Q6) were explicitly confirmed. Because `/to-spec` was invoked right after Round 2 was presented, Round 2 recommendations (Q7–Q12: `Northbridge Studio` placeholder identity, 4 accent presets + localStorage, generated local hero/work photos + React **Mocked UI Scenes**, clickable **Case Study Preview** modal + animated FAQ accordions, and reduced-motion/IntersectionObserver setup) are incorporated as the proposed defaults and can be adjusted before implementation.
- No remote issue tracker is configured yet—run `/setup-matt-pocock-skills` if you want to publish specs and tickets to GitHub Issues/Linear instead of `.scratch/studio-landing-page/`.
