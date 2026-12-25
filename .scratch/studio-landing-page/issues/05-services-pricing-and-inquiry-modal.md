# 05: Services bento, capability grid, Pricing, and Inquiry Modal

**What to build:** The `#services` section (centered headline with **Highlight Phrase**, 2×2 bento with tabbed mini-browser, iPhone notification stack, AI/SEO prompt card, and video call **Mocked UI Scenes**, full-width capability banner with avatar stack, and 6-item capability grid), the `#pricing` section (centered headline with **Highlight Phrase**, zero-gap split of two one-time-priced **Studio Packages** — `One Pager` at `$2,500` and accent-filled `Company Site` at `$4,500` with `Most popular` badge — assurance footer with copyable email, and `Custom work` horizontal strip), and the unified client-side **Inquiry Modal** wired to pre-select the chosen **Studio Package** with validation and confirmation state.

**Blocked by:** 01: App scaffold, design system, and Architectural Frame

**Status:** ready-for-agent

- [ ] `#services` mini-browser **Mocked UI Scene** lets visitors interactively switch between at least two tabs (`Live Site` / `Design`).
- [ ] Notification stack, AI/SEO prompt card, and video-call **Mocked UI Scenes** render crisply as React/Tailwind components with subtle motion/hover states.
- [ ] Full-width banner and 6-item capability grid render cleanly on desktop and mobile.
- [ ] `#pricing` displays both **Studio Packages** side by side on desktop (stacked on mobile), with the featured tier background and **Highlight Phrase** synced to the active accent color.
- [ ] Clicking either **Studio Package** CTA opens the **Inquiry Modal** with that package pre-selected; clicking `Custom work` opens it with a custom-scope option.
- [ ] **Inquiry Modal** validates required fields client-side, displays a confirmation message on submit, and closes cleanly via button, backdrop, or `Escape`.
- [ ] Pricing email button copies the studio email to clipboard and triggers toast confirmation.
