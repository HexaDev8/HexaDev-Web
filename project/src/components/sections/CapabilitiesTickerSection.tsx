"use client";

import { useState } from "react";
import { TICKER_TAGS } from "@/src/data/showcase";
import { HexagonIcon } from "@/src/components/ui/IconPrimitives";

/**
 * Angled capability marquee strip matching the reference design's diagonal ribbon,
 * enhanced with a WCAG 2.2.2 Pause/Play toggle and prefers-reduced-motion support.
 */
export function CapabilitiesTickerSection() {
  const [isPaused, setIsPaused] = useState(false);
  const repeatedTags = [...TICKER_TAGS, ...TICKER_TAGS];

  return (
    <section
      aria-label="HexaDev services ticker"
      className="relative mt-16 overflow-hidden py-8 sm:mt-24"
    >
      <div className="mx-auto mb-3 flex max-w-6xl justify-end px-4 sm:px-6">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 bg-[#152429] px-3.5 py-1 text-xs font-semibold text-[#D6E4E1] transition-colors hover:border-[#00A859] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859] cursor-pointer"
        >
          <span>{isPaused ? "Play ticker" : "Pause ticker"}</span>
        </button>
      </div>

      <div className="-rotate-1.5 bg-[#F8FAF9] py-3.5 text-[#132227] shadow-[0_14px_35px_-12px_rgba(0,0,0,0.6)]">
        <div
          className={`ticker-track flex w-max items-center gap-6 px-4 ${
            isPaused ? "is-paused" : ""
          }`}
        >
          {repeatedTags.map((tag, idx) => (
            <span
              key={`${tag}-${idx}`}
              className="inline-flex shrink-0 items-center gap-3 text-sm font-extrabold tracking-wide uppercase sm:text-base"
            >
              <span>{tag}</span>
              <HexagonIcon className="size-4 text-[#00A859]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
