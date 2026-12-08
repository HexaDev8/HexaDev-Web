"use client";

import { useState } from "react";
import { SERVICE_HIGHLIGHTS, SERVICES_LIST } from "@/src/data/services";
import { HighlightCtaCard } from "@/src/components/ui/HighlightCtaCard";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ServiceListItem } from "@/src/components/ui/ServiceListItem";
import { ServicePreviewCard } from "@/src/components/ui/ServicePreviewCard";

/**
 * Interactive "Our Services" section with vertical "WHAT WE DO" side badge,
 * numbered service selector, live preview panel, and dual stacked CTA cards.
 */
export function ServicesSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES_LIST[0].id);
  const activeService =
    SERVICES_LIST.find((service) => service.id === selectedId) ?? SERVICES_LIST[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:mt-24 sm:px-6"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#152429] p-5 sm:rounded-[2.75rem] sm:p-8 lg:p-10">
        {/* Ambient emerald corner glow */}
        <div
          className="pointer-events-none absolute -top-24 right-1/4 size-72 rounded-full bg-[#00A859]/12 blur-3xl"
          aria-hidden="true"
        />

        {/* Vertical emerald "WHAT WE DO" side marker on desktop */}
        <div
          className="absolute top-12 left-0 hidden rounded-r-xl bg-[#00A859] px-1.5 py-4 text-[10px] font-extrabold tracking-widest text-white uppercase [writing-mode:vertical-rl] rotate-180 lg:block"
          aria-hidden="true"
        >
          What We Do
        </div>

        <div className="relative z-10 lg:pl-4">
          <SectionHeading
            id="services-heading"
            prefix="Our"
            highlight="Services"
            subtitle="Full-cycle software development and creative production tailored to startups, enterprises, and growing brands."
          />

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Column 1: Numbered service tabs */}
            <div
              role="tablist"
              aria-label="Select a HexaDev service"
              className="flex flex-col gap-3 lg:col-span-4"
            >
              {SERVICES_LIST.map((service) => (
                <ServiceListItem
                  key={service.id}
                  service={service}
                  isSelected={service.id === activeService.id}
                  onSelect={setSelectedId}
                />
              ))}
            </div>

            {/* Column 2: Active service preview panel */}
            <div className="lg:col-span-5">
              <ServicePreviewCard service={activeService} />
            </div>

            {/* Column 3: Stacked dark & emerald CTA cards */}
            <div className="flex flex-col gap-4 sm:flex-row lg:col-span-3 lg:flex-col">
              {SERVICE_HIGHLIGHTS.map((highlight) => (
                <HighlightCtaCard key={highlight.id} item={highlight} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
