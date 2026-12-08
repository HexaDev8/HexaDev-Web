import { CAPABILITY_CARDS } from "@/src/data/showcase";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { TeamCapabilityCard } from "@/src/components/ui/TeamCapabilityCard";

/**
 * 6-card white bento grid on dark slate background matching the reference's
 * "Meet the Team" card grid structure while highlighting HexaDev's 6 core disciplines.
 */
export function TeamCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:mt-24 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading
          id="capabilities-heading"
          prefix="Built With"
          highlight="Precision"
          subtitle="Every discipline at HexaDev Solutions is structured around clean engineering, distinctive design, and 24×7 reliability."
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITY_CARDS.map((card) => (
          <TeamCapabilityCard key={card.id} item={card} />
        ))}
      </div>
    </section>
  );
}
