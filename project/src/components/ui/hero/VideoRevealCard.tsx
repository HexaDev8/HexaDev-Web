import { HexagonIcon } from "@/src/components/ui/IconPrimitives";

interface VideoRevealCardProps {
  badge: string;
  title: string;
  description: string;
  visible: boolean;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Progressive overlay card revealed as the hero video scrubs open on scroll.
 */
export function VideoRevealCard({
  badge,
  title,
  description,
  visible,
  tone = "dark",
  className = "",
}: VideoRevealCardProps) {
  const isDark = tone === "dark";

  return (
    <article
      className={`rounded-2xl border p-3.5 backdrop-blur-md transition-all duration-500 sm:p-4 ${
        isDark
          ? "border-white/15 bg-[#0F1C20]/82 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.65)]"
          : "border-[#132227]/10 bg-white/92 text-[#132227] shadow-[0_18px_40px_-16px_rgba(19,34,39,0.28)]"
      } ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      } ${className}`}
    >
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
          isDark
            ? "bg-[#00A859]/20 text-[#2BE086]"
            : "bg-[#00A859]/12 text-[#009914]"
        }`}
      >
        <HexagonIcon className="size-2.5 text-[#00A859]" />
        <span>{badge}</span>
      </span>

      <h3 className="mt-2 text-sm font-bold leading-snug sm:text-base">{title}</h3>
      <p
        className={`mt-1 text-xs leading-relaxed ${
          isDark ? "text-[#BAC8CB]" : "text-[#47585D]"
        }`}
      >
        {description}
      </p>
    </article>
  );
}
