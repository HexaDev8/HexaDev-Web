import type { ReactNode } from "react";
import type { ActionVariant } from "@/src/types/agency";
import { ArrowUpRightIcon } from "@/src/components/ui/IconPrimitives";

interface ActionPillButtonProps {
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  variant?: ActionVariant;
  withArrowBadge?: boolean;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

const VARIANT_STYLES: Record<ActionVariant, string> = {
  emerald:
    "bg-[#00A859] text-[#FFFFFF] hover:bg-[#00944E] shadow-[0_10px_25px_-8px_rgba(0,168,89,0.6)]",
  dark: "bg-[#132227] text-[#FFFFFF] hover:bg-[#1C3037] border border-white/10",
  "outline-dark":
    "bg-white text-[#132227] border border-[#132227]/20 hover:border-[#00A859] hover:text-[#009914]",
  "outline-light":
    "bg-white/10 text-white border border-white/25 backdrop-blur-md hover:bg-white/20",
  white:
    "bg-white text-[#132227] hover:bg-[#EBF9F2]",
};

/**
 * Reusable pill button / anchor adhering to Open/Closed Principle via variant map.
 */
export function ActionPillButton({
  href,
  type = "button",
  onClick,
  variant = "emerald",
  withArrowBadge = false,
  className = "",
  children,
  ariaLabel,
}: ActionPillButtonProps) {
  const baseClass =
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859] cursor-pointer";

  const badgeClass =
    variant === "emerald"
      ? "bg-white text-[#009914]"
      : variant === "white"
        ? "bg-[#00A859] text-white"
        : "bg-[#00A859] text-white";

  const content = (
    <>
      <span>{children}</span>
      {withArrowBadge && (
        <span
          className={`inline-flex size-7 items-center justify-center rounded-full ${badgeClass}`}
          aria-hidden="true"
        >
          <ArrowUpRightIcon className="size-3.5" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={`${baseClass} ${VARIANT_STYLES[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseClass} ${VARIANT_STYLES[variant]} ${className}`}
    >
      {content}
    </button>
  );
}
