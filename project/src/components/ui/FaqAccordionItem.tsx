import type { FaqItem } from "@/src/types/agency";

interface FaqAccordionItemProps {
  item: FaqItem;
  defaultOpen?: boolean;
}

/**
 * Native HTML <details> + <summary> disclosure item following Modern Web Guidance
 * with exclusive group name="hexadev-faq" for clean AEO-friendly Q&A rendering.
 */
export function FaqAccordionItem({
  item,
  defaultOpen = false,
}: FaqAccordionItemProps) {
  return (
    <details
      name="hexadev-faq"
      open={defaultOpen}
      className="group rounded-2xl border border-white/12 bg-[#152429] transition-colors open:border-[#00A859]/55 open:bg-[#182A30]"
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-white marker:content-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]">
        <span>{item.question}</span>
        <span
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0F1C20] text-sm font-bold text-[#00A859] transition-transform duration-200 group-open:rotate-45 group-open:bg-[#00A859] group-open:text-white"
          aria-hidden="true"
        >
          +
        </span>
      </summary>
      <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-[#B4C4C8]">
        {item.answer}
      </div>
    </details>
  );
}
