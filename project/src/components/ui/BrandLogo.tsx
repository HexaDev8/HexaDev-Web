import type { BrandLogoVariant } from "@/src/types/agency";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
}

/**
 * Vector wordmark faithful to the HexaDev <DEV> brand logo.
 * Adapts stroke and fill palettes cleanly across dark, light, and emerald surfaces.
 */
export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const primaryColor =
    variant === "emerald-surface" ? "#FFFFFF" : variant === "dark" ? "#00A859" : "#009914";
  const bracketColor =
    variant === "emerald-surface" ? "#D5FBE6" : variant === "dark" ? "#9EB0B5" : "#6E777A";

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        viewBox="0 0 180 78"
        className="h-9 w-auto sm:h-10"
        role="img"
        aria-label="HexaDev logo"
      >
        {/* HEXA bold geometric lettering */}
        <g fill={primaryColor}>
          {/* H */}
          <path d="M8 10h11v18h14V10h11v42H33V36H19v16H8V10Z" />
          {/* E */}
          <path d="M52 10h30v9H63v7h16v9H63v8h19v9H52V10Z" />
          {/* X with extended signature right diagonal matching brand logo */}
          <path d="M87 10h12l10 14L124 4h11l-19 25 17 23h-12l-11-15-15 21H84l20-27L87 10Z" />
          {/* A */}
          <path d="M142 10h12l16 42h-11l-3-9h-16l-3 9h-11l16-42Zm1 25h10l-5-15-5 15Z" />
        </g>

        {/* <DEV> sub-mark */}
        <path
          d="M95 60 88 67l7 7"
          fill="none"
          stroke={bracketColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="103"
          y="73"
          fill={primaryColor}
          fontFamily="var(--font-display), system-ui, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="1.5"
        >
          DEV
        </text>
        <path
          d="M153 60l7 7-7 7"
          fill="none"
          stroke={bracketColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
