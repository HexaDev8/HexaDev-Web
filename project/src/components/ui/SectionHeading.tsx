interface SectionHeadingProps {
  id?: string;
  prefix: string;
  highlight?: string;
  suffix?: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "dark" | "light";
}

/**
 * Consistent editorial section heading with optional emerald pill highlight word
 * matching the reference agency design ("Our [Services]", "Meet [Our Team]").
 */
export function SectionHeading({
  id,
  prefix,
  highlight,
  suffix,
  subtitle,
  align = "left",
  theme = "dark",
}: SectionHeadingProps) {
  const textColor = theme === "dark" ? "text-white" : "text-[#132227]";
  const subColor = theme === "dark" ? "text-[#A7B5B8]" : "text-[#49585C]";
  const alignClass =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      <h2
        id={id}
        className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] ${textColor}`}
      >
        {prefix}{" "}
        {highlight && (
          <span className="inline-block rounded-full bg-[#00A859] px-4 py-0.5 text-white shadow-[0_6px_20px_-6px_rgba(0,168,89,0.65)]">
            {highlight}
          </span>
        )}
        {suffix ? ` ${suffix}` : ""}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl text-sm leading-relaxed sm:text-base ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
