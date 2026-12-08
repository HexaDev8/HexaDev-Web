import Image from "next/image";
import { SITE_CONFIG } from "@/src/data/site-config";
import { ActionPillButton } from "@/src/components/ui/ActionPillButton";
import { HexagonBadge } from "@/src/components/ui/HexagonBadge";
import {
  HexagonIcon,
  StarBurstIcon,
  StarIcon,
} from "@/src/components/ui/IconPrimitives";
import { Navbar } from "@/src/components/sections/Navbar";

/**
 * Hero left pitch column explaining HexaDev's core engineering & creative value.
 */
function HeroLeftPitch() {
  return (
    <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
      <p className="max-w-xs text-sm leading-relaxed text-[#425257] sm:text-[15px]">
        {SITE_CONFIG.heroSummary}
      </p>
      <ActionPillButton href="#services" variant="outline-dark">
        Explore Services
      </ActionPillButton>
    </div>
  );
}

/**
 * Center hero portrait framed inside an emerald geometric halo with dual floating CTAs,
 * mirroring the focal centerpiece of the reference agency landing page.
 */
function HeroCenterShowcase() {
  return (
    <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center pt-2">
      {/* Subtle emerald geometric halo behind portrait */}
      <div
        className="pointer-events-none absolute top-6 size-64 rounded-full bg-gradient-to-b from-[#00A859]/18 via-[#00A859]/8 to-transparent sm:size-72"
        aria-hidden="true"
      />

      <div className="relative z-10 aspect-[3/4] w-64 overflow-hidden rounded-t-[8rem] rounded-b-[2rem] border-2 border-[#00A859]/25 bg-[#152429] shadow-[0_24px_48px_-20px_rgba(19,34,39,0.55)] sm:w-72">
        <Image
          src="/images/contact-specialist.jpg"
          alt="HexaDev Solutions lead software engineer and creative strategist"
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 640px) 256px, 288px"
          className="object-cover object-top"
        />
      </div>

      {/* Dual overlapping action pills anchored at bottom edge */}
      <div className="relative z-20 -mt-7 flex flex-wrap items-center justify-center gap-2 rounded-full bg-[#132227]/90 p-1.5 shadow-[0_18px_36px_-12px_rgba(19,34,39,0.65)] backdrop-blur-md">
        <ActionPillButton
          href="#contact"
          variant="emerald"
          className="min-h-11 px-4 py-2 text-xs sm:text-sm"
        >
          Start Your Project
        </ActionPillButton>
        <ActionPillButton
          href="#projects"
          variant="dark"
          className="min-h-11 border-0 bg-transparent px-4 py-2 text-xs hover:bg-white/10 sm:text-sm"
        >
          Let’s Collaborate
        </ActionPillButton>
      </div>
    </div>
  );
}

/**
 * Right hero column featuring 5-star trust rating and flyer core pillars.
 */
function HeroRightTrust() {
  return (
    <div className="flex flex-col items-center gap-3 text-center lg:items-end lg:text-right">
      <div
        className="flex items-center gap-1 text-[#00A859]"
        aria-label="5 out of 5 star client satisfaction"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <StarIcon key={index} className="size-4 sm:size-5" />
        ))}
      </div>
      <div>
        <p className="text-2xl font-extrabold tracking-tight text-[#132227] sm:text-3xl">
          24×7 Support
        </p>
        <p className="mt-0.5 text-xs font-medium text-[#526469] sm:text-sm">
          Unique Craft • Fast Delivery
        </p>
      </div>
      <div className="mt-1 flex flex-wrap justify-center gap-1.5 lg:justify-end">
        {SITE_CONFIG.pillars.map((pillar) => (
          <span
            key={pillar}
            className="inline-flex items-center gap-1 rounded-full bg-[#00A859]/10 px-2.5 py-1 text-[11px] font-semibold text-[#009914]"
          >
            <HexagonIcon className="size-2.5" />
            <span>{pillar}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Rounded crisp-white hero surface echoing the Creatix reference layout
 * while embedding HexaDev's geometric polygon facets and emerald-slate theme.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden rounded-b-[2.25rem] bg-[#F8FAF9] px-4 pt-4 pb-10 text-[#132227] shadow-[0_24px_60px_-25px_rgba(0,0,0,0.65)] sm:rounded-b-[3.25rem] sm:px-8 sm:pt-6 sm:pb-12"
    >
      {/* Subtle geometric polygonal facet overlay inspired by the HexaDev flyer */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(0, 168, 89, 0.12) 0, transparent 34%), radial-gradient(circle at 88% 22%, rgba(19, 34, 39, 0.08) 0, transparent 32%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Navbar />

        <div className="mt-8 flex flex-col items-center text-center sm:mt-11">
          <HexagonBadge label={SITE_CONFIG.tagline} tone="emerald" />

          <div className="relative mt-5 max-w-4xl">
            <StarBurstIcon className="pointer-events-none absolute -top-3 -left-6 hidden size-8 text-[#00A859]/75 md:block" />
            <HexagonIcon className="pointer-events-none absolute -right-7 bottom-1 hidden size-6 text-[#00A859]/65 md:block" />

            <h1
              id="hero-heading"
              className="text-balance text-3xl font-extrabold tracking-tight text-[#132227] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {SITE_CONFIG.heroHeadlineTop}{" "}
              <span className="block text-[#132227]">
                Through{" "}
                <span className="text-[#009914]">Digital &amp; Creative</span>{" "}
                Solutions
              </span>
            </h1>
          </div>
        </div>

        {/* 3-column hero visual grid matching reference proportions */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-4">
            <HeroLeftPitch />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-4">
            <HeroCenterShowcase />
          </div>
          <div className="order-3 lg:col-span-4">
            <HeroRightTrust />
          </div>
        </div>
      </div>
    </section>
  );
}
