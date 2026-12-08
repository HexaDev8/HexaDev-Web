import Image from "next/image";
import type { ServiceItem } from "@/src/types/agency";
import { CheckCircleIcon, ArrowUpRightIcon } from "@/src/components/ui/IconPrimitives";

interface ServicePreviewCardProps {
  service: ServiceItem;
}

/**
 * Active service detail showcase card displaying media, deliverables,
 * technology stack chips, and direct quote action.
 */
export function ServicePreviewCard({ service }: ServicePreviewCardProps) {
  return (
    <article
      role="tabpanel"
      id={`service-panel-${service.id}`}
      aria-labelledby={`service-tab-${service.id}`}
      className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0F1C20] p-4 sm:p-5"
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#152429]">
          <Image
            src={service.imageSrc}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 380px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1C20]/85 via-transparent to-transparent" />
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#00A859] px-3 py-1 text-xs font-bold text-white">
              {service.indexLabel} • {service.shortTitle}
            </span>
            <span className="rounded-full bg-[#0F1C20]/85 px-3 py-1 text-xs font-medium text-[#D2E3DF] backdrop-blur-sm">
              {service.turnaround}
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-xl font-bold text-white">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A7B8BC]">
          {service.summary}
        </p>

        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs font-medium text-[#DFECE9]"
            >
              <CheckCircleIcon className="mt-0.5 size-3.5 shrink-0 text-[#00A859]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {service.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-[#152429] px-2.5 py-1 text-[11px] font-medium text-[#B8C7CA]"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#00A859] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
        >
          <span>Request Quote</span>
          <ArrowUpRightIcon className="size-3.5" />
        </a>
      </div>
    </article>
  );
}
