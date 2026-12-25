# 02: Floating Navbar, alpine Hero with parallax, and client mark row

**What to build:** The centered floating top navigation bar (wordmark, dotted-divider compartments, `Pricing` / `Work` / `Services` anchor links separated by accent dots, primary CTA, and responsive mobile drawer), the full-bleed alpine Hero with locally generated landscape artwork fading into the light surface, subtle scroll-linked parallax (`useScroll` + `useTransform`), centered headline with an accent-colored **Highlight Phrase**, dual hero CTAs, and the 4-item monochrome custom SVG client mark row with category labels.

**Blocked by:** 01: App scaffold, design system, and Architectural Frame

**Status:** ready-for-agent

- [ ] Floating top navigation bar renders cleanly over the hero on desktop and opens/closes an accessible mobile drawer on narrow viewports.
- [ ] Alpine hero background image is served locally (no external CDN hotlinking) and smoothly fades into the neutral page background.
- [ ] Hero headline renders the **Highlight Phrase** inside a solid block using the active accent token (updates live with the **Floating Theme Switcher**).
- [ ] Hero background exhibits subtle scroll-linked parallax and respects `prefers-reduced-motion`.
- [ ] Primary and secondary hero CTAs render with proper interactive targets (`Talk to Ava` and `Explore our work` scrolling to `#work`).
- [ ] Four fictional monochrome client marks render with name and category subtitle without third-party trademarks.
