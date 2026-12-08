import type { TestimonialItem } from "@/src/types/agency";
import { StarIcon } from "@/src/components/ui/IconPrimitives";

interface TestimonialCardProps {
  review: TestimonialItem;
  isHighlighted?: boolean;
}

/**
 * Semantic blockquote review card with accessible rating label.
 */
export function TestimonialCard({
  review,
  isHighlighted = false,
}: TestimonialCardProps) {
  return (
    <article
      className={`flex h-full flex-col justify-between rounded-3xl border p-6 transition-colors duration-200 ${
        isHighlighted
          ? "border-[#00A859]/60 bg-[#182B31] shadow-[0_18px_40px_-20px_rgba(0,168,89,0.35)]"
          : "border-white/10 bg-[#152429]"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-1 text-[#00A859]"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: review.rating }).map((_, idx) => (
              <StarIcon key={idx} className="size-4" />
            ))}
          </div>
          <span className="rounded-full bg-white/8 px-3 py-1 text-[11px] font-medium text-[#A9BCBF]">
            {review.projectType}
          </span>
        </div>

        <blockquote className="mt-4 text-sm leading-relaxed text-[#E3EEEC] sm:text-base">
          “{review.quote}”
        </blockquote>
      </div>

      <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#00A859]/20 text-sm font-bold text-[#2BE086]"
          aria-hidden="true"
        >
          {review.author
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </div>
        <div>
          <p className="text-sm font-bold text-white">{review.author}</p>
          <p className="text-xs text-[#93A6AA]">
            {review.role}, {review.company}
          </p>
        </div>
      </footer>
    </article>
  );
}
