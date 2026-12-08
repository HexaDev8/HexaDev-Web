import { SITE_CONFIG } from "@/src/data/site-config";
import { ActionPillButton } from "@/src/components/ui/ActionPillButton";
import { HexagonBadge } from "@/src/components/ui/HexagonBadge";
import { HeroVideoStage } from "@/src/components/sections/HeroVideoStage";
import { Navbar } from "@/src/components/sections/Navbar";

/**
 * Rounded crisp-white hero surface featuring HexaDev's headline, CTA buttons,
 * and a scroll-scrubbed hero video stage that opens and reveals capability content on scroll.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip rounded-b-[2.25rem] bg-[#F6F8F8] px-4 pt-4 pb-10 text-[#132227] shadow-[0_24px_60px_-25px_rgba(0,0,0,0.65)] sm:rounded-b-[3.25rem] sm:px-8 sm:pt-6 sm:pb-14"
    >
      {/* Subtle polygonal emerald & slate facet background matching the HexaDev flyer */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 14% 16%, rgba(0, 168, 89, 0.13) 0, transparent 36%), radial-gradient(circle at 86% 20%, rgba(19, 34, 39, 0.08) 0, transparent 34%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Navbar />

        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center text-center sm:mt-11">
          <HexagonBadge
            label={`${SITE_CONFIG.tagline} • Web, Mobile & Windows`}
            tone="emerald"
          />

          <h1
            id="hero-heading"
            className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-[#132227] sm:text-5xl lg:text-[3.55rem] lg:leading-[1.06]"
          >
            Your business deserves{" "}
            <span className="block text-[#132227]">
              modern <span className="text-[#009914]">software &amp; design</span>
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#46575D] sm:text-base">
            {SITE_CONFIG.heroSummary}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <ActionPillButton
              href="#contact"
              variant="emerald"
              withArrowBadge
            >
              Start Your Project
            </ActionPillButton>
            <ActionPillButton href="#services" variant="outline-dark">
              Explore Services
            </ActionPillButton>
          </div>
        </div>

        {/* Scroll-scrubbed hero video: advances playback and reveals content on scroll */}
        <HeroVideoStage />
      </div>
    </section>
  );
}
