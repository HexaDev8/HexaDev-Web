import type { ServiceHighlight } from "@/src/types/agency";
import { ArrowUpRightIcon } from "@/src/components/ui/IconPrimitives";

interface HighlightCtaCardProps {
  item: ServiceHighlight;
}

/**
 * Stacked dark/emerald action card matching the right rail of the Services showcase.
 */
export function HighlightCtaCard({ item }: HighlightCtaCardProps) {
  const isEmerald = item.tone === "emerald";

  return (
    <a
      href={item.href}
      className={`group flex flex-1 flex-col justify-between gap-6 rounded-3xl p-5 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859] ${
        isEmerald
          ? "bg-[#00A859] text-white shadow-[0_14px_30px_-12px_rgba(0,168,89,0.6)]"
          : "border border-white/10 bg-[#1B2C32] text-white hover:border-[#00A859]/40"
      }`}
    >
      <p
        className={`text-xs leading-relaxed sm:text-sm ${
          isEmerald ? "text-[#E9FFF3]" : "text-[#B6C4C7]"
        }`}
      >
        {item.eyebrow}
      </p>

      <div className="flex items-end justify-between gap-3">
        <span className="text-lg font-bold leading-tight">{item.title}</span>
        <span
          className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${
            isEmerald
              ? "bg-white text-[#009914]"
              : "bg-white text-[#132227]"
          }`}
          aria-hidden="true"
        >
          <ArrowUpRightIcon className="size-4" />
        </span>
      </div>
    </a>
  );
}
