# 01: App scaffold, design system, and Architectural Frame

**What to build:** A runnable light-mode Next.js App Router application (React 19, TypeScript, Tailwind CSS v4, Motion for React) configured with Geist, Inter, Schibsted Grotesk, and Geist Mono Google Fonts, CSS custom-property theme tokens, the centered **Architectural Frame** (continuous dotted/dashed vertical guide rails and diagonal-hatch side gutters + **Section Hatch Dividers**), the single replaceable **Site Content Config** (`Northbridge Studio` placeholder data), clipboard-copy toast feedback, and the bottom-center **Floating Theme Switcher** displaying the active page section and toggling display fonts and 4 accent presets persisted in `localStorage`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] App compiles and starts cleanly with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, and Motion wrapped in `reducedMotion="user"`.
- [ ] All four Google Fonts (`Geist`, `Inter`, `Schibsted Grotesk`, `Geist Mono`) load as CSS variables on the root element.
- [ ] **Architectural Frame** renders continuous vertical dotted/dashed guide rails, diagonal-hatch side gutters, and reusable **Section Hatch Dividers** without horizontal overflow on mobile or desktop.
- [ ] **Floating Theme Switcher** cycles between `Geist` and `Schibsted Grotesk` and between 4 accent presets (`Cobalt`, `Emerald`, `Amber`, `Ink`), updating root CSS variables immediately and persisting choices in `localStorage`.
- [ ] **Floating Theme Switcher** tracks and displays the active section label as the visitor scrolls.
- [ ] **Site Content Config** holds all studio branding, navigation, copy, client marks, process items, work items, testimonials, **Studio Packages**, FAQs, and contact details in one typed module.
- [ ] A reusable clipboard-copy helper triggers visible toast confirmation feedback.
