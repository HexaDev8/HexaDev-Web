"use client";

import { useRef, type ReactNode } from "react";
import { SITE_CONFIG } from "@/src/data/site-config";
import { HERO_FRAME_SEQUENCE } from "@/src/data/hero-sequence";
import { useScrollFrameSequence } from "@/src/hooks/useScrollFrameSequence";
import { ActionPillButton } from "@/src/components/ui/ActionPillButton";
import { HexagonBadge } from "@/src/components/ui/HexagonBadge";
import { HexagonIcon } from "@/src/components/ui/IconPrimitives";
import { VideoRevealCard } from "@/src/components/ui/hero/VideoRevealCard";

interface HeroVideoStageProps {
  headerSlot: ReactNode;
}

/**
 * Full-screen, scroll-scrubbed hero laptop animation.
 * The laptop starts closed and opens as the user scrolls on every device (desktop + mobile),
 * rendered from an image sequence on a full-viewport canvas with portrait-aware framing.
 */
export function HeroVideoStage({ headerSlot }: HeroVideoStageProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollStage = useScrollFrameSequence(runwayRef, canvasRef, HERO_FRAME_SEQUENCE);

  const reveal = (visible: boolean, hiddenShift = "translate-y-4") =>
    visible
      ? "pointer-events-auto translate-y-0 opacity-100"
      : `pointer-events-none ${hiddenShift} opacity-0`;

  return (
    <div ref={runwayRef} className="hero-video-runway relative w-full">
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#DCDBD6] text-[#132227]">
        {/* Full-screen animation canvas (decorative) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full"
        />

        {/* Navbar */}
        <div className="relative z-20 mx-auto w-full max-w-6xl shrink-0 px-3 pt-3 sm:px-6 sm:pt-4">
          {headerSlot}
          <h1 id="hero-heading" className="sr-only">
            Your business deserves modern software and design — HexaDev Solutions
          </h1>
          <p className="sr-only">{SITE_CONFIG.heroSummary}</p>
        </div>

        {/* Bottom reveal dock */}
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-6xl shrink-0 px-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
          <div
            className={`mb-2 flex justify-center transition-all duration-300 ${
              scrollStage === 0 ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#132227] px-4 py-2 text-xs font-semibold text-white shadow-lg">
              <HexagonIcon className="size-3.5 text-[#00A859]" />
              <span>Scroll to open HexaDev Studio</span>
              <span aria-hidden="true">↓</span>
            </span>
          </div>

          {/* Desktop */}
          <div className="hidden grid-cols-12 items-end gap-4 lg:grid">
            <div className="col-span-3">
              <VideoRevealCard
                badge="01 • Web & Mobile"
                title="Full-Stack Apps"
                description="Next.js web apps, iOS & Android mobile builds with SEO & AEO."
                visible={scrollStage >= 1}
                tone="dark"
              />
            </div>
            <div
              className={`col-span-6 flex flex-col items-center gap-2 pb-0.5 text-center transition-all duration-500 ${reveal(scrollStage >= 3)}`}
            >
              <HexagonBadge label={`${SITE_CONFIG.tagline} • Web, Mobile & Windows`} tone="emerald" />
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <ActionPillButton href="#contact" variant="emerald" withArrowBadge>
                  Start Your Project
                </ActionPillButton>
                <ActionPillButton href="#services" variant="dark">
                  Explore Services
                </ActionPillButton>
              </div>
            </div>
            <div className="col-span-3">
              <VideoRevealCard
                badge="02 • Windows & Media"
                title="Desktop & Creative"
                description="Windows POS software, graphic design & video editing 24×7."
                visible={scrollStage >= 2}
                tone="light"
              />
            </div>
          </div>

          {/* Mobile / tablet */}
          <div className="flex flex-col gap-2 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              <VideoRevealCard
                badge="Web & Mobile"
                title="Full-Stack Apps"
                description="Next.js, iOS & Android."
                visible={scrollStage >= 1}
                tone="dark"
                className="p-3"
              />
              <VideoRevealCard
                badge="Windows & Media"
                title="Desktop & Design"
                description="POS, Graphics & Video."
                visible={scrollStage >= 2}
                tone="light"
                className="p-3"
              />
            </div>
            <div
              className={`flex items-center justify-center gap-2 transition-all duration-500 ${reveal(scrollStage >= 3, "translate-y-3")}`}
            >
              <ActionPillButton href="#contact" variant="emerald" withArrowBadge className="min-h-11 flex-1 px-3 text-xs sm:flex-none sm:px-5">
                Start Project
              </ActionPillButton>
              <ActionPillButton href="#services" variant="dark" className="min-h-11 flex-1 px-3 text-xs sm:flex-none sm:px-5">
                Services
              </ActionPillButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
