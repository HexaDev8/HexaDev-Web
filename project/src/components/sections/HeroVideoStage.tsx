"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SITE_CONFIG } from "@/src/data/site-config";
import { ActionPillButton } from "@/src/components/ui/ActionPillButton";
import { HexagonBadge } from "@/src/components/ui/HexagonBadge";
import { HexagonIcon } from "@/src/components/ui/IconPrimitives";
import { VideoRevealCard } from "@/src/components/ui/hero/VideoRevealCard";

interface HeroVideoStageProps {
  headerSlot: ReactNode;
}

/**
 * Full-screen (100dvw x 100dvh) scroll-scrubbed hero video stage.
 * Displays the closed laptop clearly on initial load (t = 0) against a matching
 * light studio canvas, scrubs smoothly via seek-safe currentTime updates on scroll,
 * and progressively reveals HexaDev capability cards and CTAs as the laptop opens.
 */
export function HeroVideoStage({ headerSlot }: HeroVideoStageProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrollStage, setScrollStage] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    const runwayEl = runwayRef.current;
    const videoEl = videoRef.current;
    if (!runwayEl || !videoEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const jumpToEnd = () => {
        if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
          videoEl.currentTime = videoEl.duration * 0.92;
        }
        setScrollStage(3);
      };
      if (videoEl.readyState >= 1) {
        const raf = requestAnimationFrame(jumpToEnd);
        return () => cancelAnimationFrame(raf);
      }
      videoEl.addEventListener("loadedmetadata", jumpToEnd, { once: true });
      return () => videoEl.removeEventListener("loadedmetadata", jumpToEnd);
    }

    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;
    let lastStage: 0 | 1 | 2 | 3 = 0;
    let decoderPrimed = false;
    let fallbackAutoPlayed = false;

    const computeStage = (progress: number): 0 | 1 | 2 | 3 => {
      if (progress >= 0.68) return 3;
      if (progress >= 0.4) return 2;
      if (progress >= 0.14) return 1;
      return 0;
    };

    const syncTargetProgress = () => {
      const rect = runwayEl.getBoundingClientRect();
      const maxScroll = Math.max(1, runwayEl.offsetHeight - window.innerHeight);
      const traveled = Math.min(maxScroll, Math.max(0, -rect.top));
      targetProgress = Math.min(1, Math.max(0, traveled / maxScroll));
    };

    const applySeek = () => {
      if (
        videoEl.readyState < 1 ||
        !Number.isFinite(videoEl.duration) ||
        videoEl.duration <= 0
      ) {
        return;
      }
      const desiredTime = Math.min(
        videoEl.duration - 0.02,
        Math.max(0, currentProgress * videoEl.duration)
      );
      if (!videoEl.seeking && Math.abs(videoEl.currentTime - desiredTime) > 0.015) {
        videoEl.currentTime = desiredTime;
      }
    };

    const tick = () => {
      currentProgress += (targetProgress - currentProgress) * 0.24;

      if (Math.abs(targetProgress - currentProgress) < 0.002) {
        currentProgress = targetProgress;
      }

      applySeek();

      const nextStage = computeStage(currentProgress);
      if (nextStage !== lastStage) {
        lastStage = nextStage;
        setScrollStage(nextStage);
      }

      if (
        !fallbackAutoPlayed &&
        currentProgress > 0.16 &&
        videoEl.currentTime < 0.05 &&
        videoEl.paused
      ) {
        fallbackAutoPlayed = true;
        videoEl.play().catch(() => { });
      }

      if (Math.abs(targetProgress - currentProgress) >= 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    // On iOS Safari, autoPlay primes the hardware decoder so frame 0 actually paints.
    // As soon as playback starts, pause immediately at the scroll-synced time (0 at top).
    const onFirstPlaying = () => {
      if (decoderPrimed) return;
      decoderPrimed = true;
      if (!fallbackAutoPlayed) {
        videoEl.pause();
        syncTargetProgress();
        currentProgress = targetProgress;
        applySeek();
      }
    };

    const unlockDecoder = () => {
      if (decoderPrimed) return;
      if (videoEl.readyState === 0) {
        videoEl.load();
      }
      videoEl
        .play()
        .then(() => {
          if (!fallbackAutoPlayed) {
            decoderPrimed = true;
            videoEl.pause();
            applySeek();
          }
        })
        .catch(() => {});
    };

    const onTimeUpdate = () => {
      if (
        fallbackAutoPlayed &&
        Number.isFinite(videoEl.duration) &&
        videoEl.currentTime >= videoEl.duration - 0.08
      ) {
        videoEl.pause();
      }
    };

    const onScrollOrResize = () => {
      syncTargetProgress();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onSeeked = () => {
      applySeek();
    };

    const onLoadedData = () => {
      if (!fallbackAutoPlayed) {
        videoEl.pause();
      }
      syncTargetProgress();
      currentProgress = targetProgress;
      applySeek();
    };

    videoEl.addEventListener("playing", onFirstPlaying);
    videoEl.addEventListener("loadeddata", onLoadedData);
    videoEl.addEventListener("seeked", onSeeked);
    videoEl.addEventListener("timeupdate", onTimeUpdate);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("touchstart", unlockDecoder, { once: true, passive: true });
    window.addEventListener("pointerdown", unlockDecoder, { once: true, passive: true });

    syncTargetProgress();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      videoEl.removeEventListener("playing", onFirstPlaying);
      videoEl.removeEventListener("loadeddata", onLoadedData);
      videoEl.removeEventListener("seeked", onSeeked);
      videoEl.removeEventListener("timeupdate", onTimeUpdate);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("touchstart", unlockDecoder);
      window.removeEventListener("pointerdown", unlockDecoder);
    };
  }, []);

  return (
    <div ref={runwayRef} className="hero-video-runway relative w-full">
      {/* Full-screen pinned viewport: responsive column on mobile, full-bleed edge-to-edge on desktop */}
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#D9D8D3] text-[#132227]">
        {/* Top Navbar floating cleanly over the upper studio wall */}
        <div className="relative z-20 mx-auto w-full max-w-6xl shrink-0 px-4 pt-3 sm:px-6 sm:pt-4">
          {headerSlot}
          <h1 id="hero-heading" className="sr-only">
            Your business deserves modern software and design — HexaDev Solutions
          </h1>
        </div>

        {/* Video: prominent 4:3 crop on mobile (<md) with autoPlay decoder priming, full-screen absolute on desktop (md+) */}
        <div className="relative my-auto w-full shrink-0 md:static">
          <video
            ref={videoRef}
            src="/videos/Hero.mp4"
            width={1920}
            height={1080}
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="block aspect-[4/3] w-full object-cover object-center md:absolute md:inset-0 md:aspect-auto md:h-full md:w-full md:object-cover md:object-[50%_50%]"
          />
        </div>

        {/* Bottom Overlay Dock: Initial scroll prompt -> Progressive content reveals */}
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-6xl shrink-0 px-4 pb-4 sm:px-6 sm:pb-6">
          {/* Initial closed-laptop scroll hint */}
          <div
            className={`mb-2 flex justify-center transition-all duration-300 ${scrollStage === 0
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0"
              }`}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#132227]/15 bg-[#132227] px-4 py-2 text-xs font-semibold text-white shadow-lg">
              <HexagonIcon className="size-3.5 text-[#00A859]" />
              <span>Scroll down to open HexaDev Studio</span>
              <span aria-hidden="true">↓</span>
            </span>
          </div>

          {/* Desktop edge-framed reveal cards so the center laptop screen stays unobstructed */}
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
              className={`col-span-6 flex flex-col items-center gap-2 pb-0.5 text-center transition-all duration-500 ${scrollStage >= 3
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
                }`}
            >
              <HexagonBadge
                label={`${SITE_CONFIG.tagline} • Web, Mobile & Windows`}
                tone="emerald"
              />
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

          {/* Mobile / Tablet compact reveal dock */}
          <div className="flex flex-col gap-2 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              <VideoRevealCard
                badge="Web & Mobile"
                title="Full-Stack Apps"
                description="Next.js, iOS & Android."
                visible={scrollStage >= 1}
                tone="dark"
              />
              <VideoRevealCard
                badge="Windows & Media"
                title="Desktop & Design"
                description="POS, Graphics & Video."
                visible={scrollStage >= 2}
                tone="light"
              />
            </div>

            <div
              className={`flex flex-wrap items-center justify-center gap-2 pt-0.5 transition-all duration-500 ${scrollStage >= 3
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none translate-y-3 opacity-0"
                }`}
            >
              <ActionPillButton
                href="#contact"
                variant="emerald"
                withArrowBadge
                className="min-h-10 px-4 py-2 text-xs"
              >
                Start Your Project
              </ActionPillButton>
              <ActionPillButton
                href="#services"
                variant="dark"
                className="min-h-10 px-4 py-2 text-xs"
              >
                Explore Services
              </ActionPillButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
