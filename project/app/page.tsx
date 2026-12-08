import { AboutSection } from "@/src/components/sections/AboutSection";
import { BrandStatementDivider } from "@/src/components/sections/BrandStatementDivider";
import { CapabilitiesTickerSection } from "@/src/components/sections/CapabilitiesTickerSection";
import { ContactSection } from "@/src/components/sections/ContactSection";
import { FaqSection } from "@/src/components/sections/FaqSection";
import { FooterSection } from "@/src/components/sections/FooterSection";
import { HeroSection } from "@/src/components/sections/HeroSection";
import { JsonLdScripts } from "@/src/components/sections/JsonLdScripts";
import { MetricsBarSection } from "@/src/components/sections/MetricsBarSection";
import { ProjectsSection } from "@/src/components/sections/ProjectsSection";
import { ServicesSection } from "@/src/components/sections/ServicesSection";
import { TeamCapabilitiesSection } from "@/src/components/sections/TeamCapabilitiesSection";
import { TestimonialsSection } from "@/src/components/sections/TestimonialsSection";

/**
 * HexaDev Solutions Home Page — composed strictly from independent,
 * single-responsibility section containers and structured JSON-LD metadata.
 */
export default function HomePage() {
  return (
    <>
      <JsonLdScripts />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#00A859] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <HeroSection />

      <main id="main-content" className="flex-1">
        <MetricsBarSection />
        <AboutSection />
        <ServicesSection />
        <BrandStatementDivider />
        <ProjectsSection />
        <TeamCapabilitiesSection />
        <TestimonialsSection />
        <CapabilitiesTickerSection />
        <FaqSection />
        <ContactSection />
      </main>

      <FooterSection />
    </>
  );
}
