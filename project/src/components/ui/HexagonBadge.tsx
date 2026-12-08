import { HexagonIcon } from "@/src/components/ui/IconPrimitives";

interface HexagonBadgeProps {
  label: string;
  tone?: "emerald" | "slate" | "light";
  className?: string;
}

/**
 * Pill badge featuring the signature HexaDev emerald hexagon mark from the company flyer.
 */
export function HexagonBadge({
  label,
  tone = "light",
  className = "",
}: HexagonBadgeProps) {
  const toneClasses =
    tone === "emerald"
      ? "bg-[#00A859]/15 text-[#00A859] border-[#00A859]/30"
      : tone === "slate"
        ? "bg-[#152429] text-[#E6F2EE] border-white/15"
        : "bg-[#0F1C20]/6 text-[#0F1C20] border-[#0F1C20]/12";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase ${toneClasses} ${className}`}
    >
      <HexagonIcon className="size-3.5 text-[#00A859] shrink-0" />
      <span>{label}</span>
    </span>
  );
}
