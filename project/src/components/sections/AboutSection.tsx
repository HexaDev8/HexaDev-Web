import Image from "next/image";
import { SITE_CONFIG } from "@/src/data/site-config";
import { ActionPillButton } from "@/src/components/ui/ActionPillButton";
import { HexagonIcon, StarBurstIcon } from "@/src/components/ui/IconPrimitives";

/**
 * Left wide bento card showcasing team engineering & emerald agency ribbon.
 */
function AboutTeamPhotoCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#152429] lg:col-span-7">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src="/images/about-team.jpg"
          alt="HexaDev Solutions software developers and designers collaborating in studio"
          fill
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover grayscale contrast-115"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1C20]/70 via-transparent to-transparent" />
      </div>

      {/* Vibrant emerald agency ribbon echoing the reference design */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#00A859] px-5 py-4 text-white sm:px-7">
        <div>
          <p className="text-[11px] font-bold tracking-widest text-[#DCFFEB] uppercase">
            {SITE_CONFIG.legalName}
          </p>
          <p className="text-base font-extrabold tracking-tight sm:text-lg">
            A FULL-STACK SOFTWARE &amp; CREATIVE AGENCY
          </p>
        </div>
        <HexagonIcon className="size-7 text-white/90" />
      </div>
    </div>
  );
}

/**
 * Right tall card presenting HexaDev's flyer pillars and agile workflow.
 */
function AboutCraftCard() {
  return (
    <aside className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#16272D] via-[#122025] to-[#0D171B] p-6 sm:p-7 lg:col-span-5">
      <StarBurstIcon
        className="pointer-events-none absolute -top-2 right-5 size-10 text-[#00A859]/30"
      />

      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00A859]/18 px-3 py-1 text-xs font-bold tracking-wide text-[#2BE086] uppercase">
          <HexagonIcon className="size-3" />
          <span>{SITE_CONFIG.tagline}</span>
        </span>

        <h3 className="mt-4 text-2xl font-bold leading-snug text-white">
          Engineering meets visual creativity under one roof.
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#A8B9BD]">
          From clean SOLID web and mobile codebases to Windows business
          software, brand graphics, and launch videos, we stay agile and work
          hand-in-hand with your team from concept to launch.
        </p>
      </div>

      <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
        <div className="grid grid-cols-3 gap-2 text-center">
          {SITE_CONFIG.pillars.map((pillar) => (
            <div
              key={pillar}
              className="rounded-2xl border border-white/10 bg-[#0F1C20]/80 px-2 py-3"
            >
              <HexagonIcon className="mx-auto size-4 text-[#00A859]" />
              <p className="mt-1.5 text-xs font-bold text-white">{pillar}</p>
            </div>
          ))}
        </div>

        <ActionPillButton
          href="#contact"
          variant="emerald"
          withArrowBadge
          className="w-full"
        >
          Discuss Your Idea
        </ActionPillButton>
      </div>
    </aside>
  );
}

/**
 * About / Philosophy section ("Turning Ideas Into Masterpieces").
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:mt-24 sm:px-6"
    >
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2
            id="about-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
          >
            Turning Ideas Into{" "}
            <span className="text-[#2BE086]">Masterpieces</span>
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-[#A7B8BC] sm:text-base lg:col-span-6">
          We may be a focused engineering and creative collective, but our
          standards know no bounds. By pairing modular software engineering with
          bold visual craft, HexaDev Solutions turns ambitious concepts into
          fast, reliable digital products.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <AboutTeamPhotoCard />
        <AboutCraftCard />
      </div>
    </section>
  );
}
