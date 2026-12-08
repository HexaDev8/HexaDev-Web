"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/src/data/showcase";
import { ArrowLeftIcon, ArrowRightIcon } from "@/src/components/ui/IconPrimitives";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { TestimonialCard } from "@/src/components/ui/TestimonialCard";

/**
 * Client reviews section with interactive highlight switcher and accessible controls.
 */
export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:mt-24 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          id="reviews-heading"
          prefix="Client"
          highlight="Reviews"
          subtitle="What founders and operations teams say about shipping web, mobile, Windows, and creative projects with HexaDev."
        />

        <div className="flex items-center gap-2.5 self-start sm:self-end">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Highlight previous client review"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-[#152429] text-white transition-colors hover:border-[#00A859] hover:bg-[#00A859] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859] cursor-pointer"
          >
            <ArrowLeftIcon className="size-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Highlight next client review"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-[#152429] text-white transition-colors hover:border-[#00A859] hover:bg-[#00A859] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859] cursor-pointer"
          >
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((review, index) => (
          <TestimonialCard
            key={review.id}
            review={review}
            isHighlighted={index === activeIndex}
          />
        ))}
      </div>
    </section>
  );
}
