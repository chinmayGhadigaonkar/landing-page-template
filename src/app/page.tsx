import {
  ArchitecturalFrame,
  HighlightPhrase,
  SectionHatchDivider,
} from "@/components/architectural-frame";
import { FloatingThemeSwitcher } from "@/components/floating-theme-switcher";
import { siteConfig } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <ArchitecturalFrame>
        <main className="w-full pb-24">
          {/* #home — Ticket 02: Floating Navbar, Alpine Hero & Client Marks */}
          <section
            id="home"
            className="flex min-h-[28rem] flex-col items-center justify-center px-6 py-24 text-center md:px-12"
          >
            <h1 className="max-w-[26ch] font-display text-3xl font-semibold leading-snug tracking-tight text-balance text-neutral-800 md:text-5xl">
              {siteConfig.hero.headlinePrefix}{" "}
              <HighlightPhrase>{siteConfig.hero.headlineHighlight}</HighlightPhrase>{" "}
              {siteConfig.hero.headlineSuffix}
            </h1>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-neutral-600">
              {siteConfig.hero.subheading}
            </p>
          </section>

          <SectionHatchDivider />

          {/* #process — Ticket 03: 2x2 Process Bento Grid & Mocked UI Scenes */}
          <section
            id="process"
            className="min-h-[16rem] px-6 py-16 md:px-12"
          >
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-800">
              {siteConfig.process.heading}
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm text-neutral-600">
              {siteConfig.process.description}
            </p>
          </section>

          <SectionHatchDivider reverse />

          {/* #work — Ticket 04: Selected Work Showcase & Case Study Preview */}
          <section
            id="work"
            className="min-h-[16rem] px-6 py-16 text-center md:px-12"
          >
            <h2 className="mx-auto max-w-[34ch] font-display text-2xl font-semibold tracking-tight text-balance text-neutral-800">
              {siteConfig.work.heading}
            </h2>
          </section>

          <SectionHatchDivider />

          {/* #spotlight — Ticket 04: Spotlight Testimonial */}
          <section
            id="spotlight"
            className="min-h-[12rem] px-6 py-16 md:px-12"
          >
            <p className="mx-auto max-w-[48ch] text-center font-display text-lg font-medium text-neutral-700">
              &ldquo;{siteConfig.spotlight.featured.quote}&rdquo;
            </p>
          </section>

          {/* #wall — Ticket 04: Testimonial Wall */}
          <section
            id="wall"
            className="min-h-[10rem] border-t border-dotted border-neutral-300/80 px-6 py-14 md:px-12"
          >
            <p className="text-center text-sm text-neutral-500">
              {siteConfig.wall.items.length} client notes ready for Ticket 04
            </p>
          </section>

          <SectionHatchDivider reverse />

          {/* #services — Ticket 03/05: Services Bento Grid & Capabilities */}
          <section
            id="services"
            className="min-h-[16rem] px-6 py-16 text-center md:px-12"
          >
            <h2 className="mx-auto max-w-[32ch] font-display text-2xl font-semibold tracking-tight text-balance text-neutral-800">
              {siteConfig.services.headlinePrefix}{" "}
              <HighlightPhrase>{siteConfig.services.headlineHighlight}</HighlightPhrase>
            </h2>
          </section>

          <SectionHatchDivider />

          {/* #pricing — Ticket 05: Studio Packages & Custom Work */}
          <section
            id="pricing"
            className="min-h-[16rem] px-6 py-16 text-center md:px-12"
          >
            <h2 className="mx-auto max-w-[34ch] font-display text-2xl font-semibold tracking-tight text-balance text-neutral-800">
              {siteConfig.pricing.headlinePrefix}{" "}
              <HighlightPhrase>{siteConfig.pricing.headlineHighlight}</HighlightPhrase>{" "}
              {siteConfig.pricing.headlineSuffix}
            </h2>
          </section>

          <SectionHatchDivider reverse />

          {/* #faqs — Ticket 05: FAQ Accordions */}
          <section
            id="faqs"
            className="min-h-[14rem] px-6 py-16 text-center md:px-12"
          >
            <h2 className="mx-auto max-w-[36ch] font-display text-2xl font-semibold tracking-tight text-balance text-neutral-800">
              {siteConfig.faqs.heading}
            </h2>
          </section>

          <SectionHatchDivider />

          {/* #contact — Ticket 05: Closing CTA & Footer */}
          <section
            id="contact"
            className="min-h-[12rem] px-6 py-16 text-center md:px-12"
          >
            <h2 className="mx-auto max-w-[34ch] font-display text-2xl font-semibold tracking-tight text-balance text-neutral-800">
              {siteConfig.contact.heading}
            </h2>
          </section>
        </main>
      </ArchitecturalFrame>

      <FloatingThemeSwitcher />
    </>
  );
}
