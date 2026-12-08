import type { CapabilityCardItem } from "@/src/types/agency";
import { ArrowUpRightIcon, DisciplineIcon } from "@/src/components/ui/IconPrimitives";

interface TeamCapabilityCardProps {
  item: CapabilityCardItem;
}

/**
 * Light-surface bento card echoing the 6-card grid in the reference design.
 * Combines emerald hexagon icon badge, role/pillar metadata, and crisp typography.
 */
export function TeamCapabilityCard({ item }: TeamCapabilityCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-3xl bg-white p-6 text-[#132227] shadow-[0_14px_35px_-18px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-translate-y-1">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="relative flex size-13 shrink-0 items-center justify-center rounded-2xl bg-[#00A859]/12 text-[#009914] ring-1 ring-[#00A859]/25">
              <DisciplineIcon iconKey={item.iconKey} className="size-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold tracking-wider text-[#009914] uppercase">
                {item.badge}
              </span>
              <h3 className="text-lg font-bold leading-snug text-[#132227]">
                {item.title}
              </h3>
              <p className="text-xs font-medium text-[#526368]">
                {item.roleOrPillar}
              </p>
            </div>
          </div>

          <a
            href="#contact"
            aria-label={`Discuss ${item.title} with HexaDev`}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#132227] text-white transition-colors group-hover:bg-[#00A859] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
          >
            <ArrowUpRightIcon className="size-4" />
          </a>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#435358]">
          {item.description}
        </p>
      </div>
    </article>
  );
}
