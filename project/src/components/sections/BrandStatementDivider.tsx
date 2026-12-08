import { HexagonIcon } from "@/src/components/ui/IconPrimitives";

/**
 * Bold typographic divider echoing "Innovate + Inspire + Create" from the reference.
 */
export function BrandStatementDivider() {
  const words = ["Innovate", "Inspire", "Create"] as const;

  return (
    <div
      aria-label="HexaDev philosophy: Innovate, Inspire, Create"
      className="mx-auto mt-14 w-full max-w-6xl px-4 sm:mt-20 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-center gap-4 border-y border-white/10 py-6 text-center sm:gap-8 sm:py-8">
        {words.map((word, idx) => (
          <div key={word} className="flex items-center gap-4 sm:gap-8">
            <span className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {word}
            </span>
            {idx < words.length - 1 && (
              <HexagonIcon className="size-5 text-[#00A859] sm:size-7" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
