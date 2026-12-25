import {
  ArchitecturalFrame,
  SectionHatchDivider,
} from "@/components/architectural-frame";
import { FloatingThemeSwitcher } from "@/components/floating-theme-switcher";
import { InquiryModal } from "@/components/inquiry-modal";
import { Navbar } from "@/components/sections/navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { WorkSection } from "@/components/sections/work-section";
import {
  SpotlightSection,
  WallSection,
} from "@/components/sections/testimonials-section";
import { ServicesSection } from "@/components/sections/services-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";
import {
  ContactCtaSection,
  Footer,
} from "@/components/sections/contact-footer";

export default function HomePage() {
  return (
    <>
      <ArchitecturalFrame>
        <Navbar />
        <main className="w-full">
          <HeroSection />
          <SectionHatchDivider />
          <ProcessSection />
          <SectionHatchDivider reverse />
          <WorkSection />
          <SectionHatchDivider />
          <SpotlightSection />
          <WallSection />
          <SectionHatchDivider reverse />
          <ServicesSection />
          <SectionHatchDivider />
          <PricingSection />
          <SectionHatchDivider reverse />
          <FaqSection />
          <SectionHatchDivider />
          <ContactCtaSection />
        </main>
        <Footer />
      </ArchitecturalFrame>

      <InquiryModal />
      <FloatingThemeSwitcher />
    </>
  );
}
