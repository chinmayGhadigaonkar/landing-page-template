# 06: FAQs, closing CTA, Footer, and full-page verification

**What to build:** The `#faqs` section with 6 smoothly animated accordion items (first item open by default) plus chat/copy-email prompt links, the `#contact` closing CTA band, the structured Footer (`Company`, `Products`, `Legal`, social links, copyright, and copyable email), all remaining page-wide CTAs connected to the **Inquiry Modal**, and a complete verification pass covering TypeScript checking, production build, and desktop/mobile browser testing of every interactive flow and reduced-motion state.

**Blocked by:** 02: Floating Navbar, alpine Hero with parallax, and client mark row, 03: Process 2x2 bento with interactive Mocked UI Scenes, 04: Work showcase with Case Study Preview modal and Testimonials, 05: Services bento, capability grid, Pricing, and Inquiry Modal

**Status:** ready-for-agent

- [ ] All 6 FAQ items toggle expanded/collapsed smoothly with keyboard support and accurate `aria-expanded` attributes; only the first item starts open.
- [ ] `#contact` closing CTA buttons and navbar/hero/FAQ inquiry triggers all open the unified **Inquiry Modal**.
- [ ] Footer displays brand mark, tagline, grouped link columns, social icons, copyright, and copy-email trigger with toast confirmation.
- [ ] TypeScript check and Next.js production build succeed with zero errors.
- [ ] Desktop and mobile browser verification confirm all 9 sections, zero console/hydration errors, zero broken local images, zero horizontal overflow, working **Floating Theme Switcher** persistence, working **Case Study Preview** and **Inquiry Modal** flows, and interactive **Mocked UI Scenes**.
