"use client";

import { useEffect, useRef, useState } from "react";
import { ActionPillButton } from "@/src/components/ui/ActionPillButton";
import { HexagonIcon } from "@/src/components/ui/IconPrimitives";
import { VideoRevealCard } from "@/src/components/ui/hero/VideoRevealCard";

/**
 * Scroll-scrubbed video stage for the Hero section.
 * Starts at frame 0 when the site loads, smoothly advances hero-video.mp4
 * as the user scrolls through the sticky runway, and progressively reveals
 * HexaDev service & capability content cards.
 */
export function HeroVideoStage() {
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

    const computeStage = (progress: number): 0 | 1 | 2 | 3 => {
      if (progress >= 0.72) return 3;
      if (progress >= 0.45) return 2;
      if (progress >= 0.18) return 1;
      return 0;
    };

    const syncTargetProgress = () => {
      const rect = runwayEl.getBoundingClientRect();
      const maxScroll = Math.max(1, runwayEl.offsetHeight - window.innerHeight * 0.72);
      const traveled = Math.min(maxScroll, Math.max(0, -rect.top + 80));
      targetProgress = Math.min(1, Math.max(0, traveled / maxScroll));
    };

    const tick = () => {
      currentProgress += (targetProgress - currentProgress) * 0.16;

      if (Math.abs(targetProgress - currentProgress) < 0.001) {
        currentProgress = targetProgress;
      }

      if (
        videoEl.readyState >= 1 &&
        Number.isFinite(videoEl.duration) &&
        videoEl.duration > 0
      ) {
        const nextTime = currentProgress * videoEl.duration;
        if (Math.abs(videoEl.currentTime - nextTime) > 0.015) {
          videoEl.currentTime = nextTime;
        }
      }

      const nextStage = computeStage(currentProgress);
      if (nextStage !== lastStage) {
        lastStage = nextStage;
        setScrollStage(nextStage);
      }

      if (Math.abs(targetProgress - currentProgress) >= 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScrollOrResize = () => {
      syncTargetProgress();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMetadataLoaded = () => {
      videoEl.pause();
      syncTargetProgress();
      videoEl.currentTime = targetProgress * (videoEl.duration || 0);
    };

    videoEl.addEventListener("loadedmetadata", onMetadataLoaded);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    syncTargetProgress();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      videoEl.removeEventListener("loadedmetadata", onMetadataLoaded);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return (
    <div
      ref={runwayRef}
      className="hero-video-runway relative mx-auto mt-6 w-full max-w-6xl sm:mt-8"
    >
      <div className="sticky top-4 flex flex-col gap-4 sm:top-6">
        {/* Scroll-scrubbed 16:9 widescreen hero video frame */}
        <div className="relative overflow-hidden rounded-[1.5rem] border border-[#132227]/12 bg-[#0F1C20] shadow-[0_28px_65px_-22px_rgba(19,34,39,0.55)] sm:rounded-[2.25rem]">
          <video
            ref={videoRef}
            src="/videos/hero-video.mp4"
            width={1920}
            height={1080}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="block aspect-video w-full object-cover"
          />

          {/* Subtle bottom gradient for crisp foreground legibility */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0F1C20]/85 via-[#0F1C20]/25 to-transparent"
            aria-hidden="true"
          />

          {/* Initial scroll prompt visible at frame 0 */}
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4 transition-opacity duration-300 sm:bottom-6 ${
              scrollStage === 0 ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#132227]/85 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <HexagonIcon className="size-3.5 text-[#00A859]" />
              <span>Scroll down to reveal HexaDev Studio</span>
              <span aria-hidden="true">↓</span>
            </span>
          </div>

          {/* Desktop overlaid progressive content cards inside the video frame */}
          <div className="pointer-events-none absolute inset-x-4 bottom-4 hidden grid-cols-12 items-end gap-4 lg:grid sm:inset-x-6 sm:bottom-6">
            <div className="col-span-4">
              <VideoRevealCard
                badge="01 • Web & Mobile"
                title="Full-Stack Applications"
                description="Next.js web apps, Android & iOS mobile builds engineered for speed, SEO, and AEO."
                visible={scrollStage >= 1}
                tone="dark"
              />
            </div>

            <div
              className={`pointer-events-auto col-span-4 flex flex-col items-center gap-2.5 pb-1 text-center transition-all duration-500 ${
                scrollStage >= 3
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00A859] px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase shadow-md">
                <HexagonIcon className="size-3" />
                <span>Unique • Fast Delivery • 24×7 Support</span>
              </span>
              <ActionPillButton href="#contact" variant="white" withArrowBadge>
                Launch With HexaDev
              </ActionPillButton>
            </div>

            <div className="col-span-4">
              <VideoRevealCard
                badge="02 • Windows & Creative"
                title="Desktop, Design & Video"
                description="Custom Windows POS software, graphic designing, and commercial video editing."
                visible={scrollStage >= 2}
                tone="light"
              />
            </div>
          </div>
        </div>

        {/* Mobile & Tablet progressive reveal cards cleanly below the 16:9 video */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
          <VideoRevealCard
            badge="01 • Web & Mobile"
            title="Full-Stack Applications"
            description="Next.js websites, iOS & Android apps engineered for speed and growth."
            visible={scrollStage >= 1}
            tone="dark"
          />
          <VideoRevealCard
            badge="02 • Windows & Creative"
            title="Desktop, Design & Video"
            description="Custom Windows software, graphic designing, and video editing with 24×7 support."
            visible={scrollStage >= 2}
            tone="light"
          />
        </div>
      </div>
    </div>
  );
}
