import { FAQ_ITEMS } from "@/src/data/showcase";
import { FaqAccordionItem } from "@/src/components/ui/FaqAccordionItem";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

/**
 * AEO & GEO structured FAQ section using native HTML <details name="hexadev-faq">
 * aligned 1:1 with the FAQPage JSON-LD schema.
 */
export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:mt-24 sm:px-6"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="faq-heading"
            prefix="Frequently Asked"
            highlight="Questions"
            subtitle="Clear answers about HexaDev Solutions' engineering stack, mobile & Windows apps, turnaround speed, and 24×7 support."
          />
        </div>

        <div className="flex flex-col gap-3.5 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => (
            <FaqAccordionItem key={item.id} item={item} defaultOpen={idx === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
