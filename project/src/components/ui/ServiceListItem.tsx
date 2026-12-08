import type { ServiceItem } from "@/src/types/agency";
import { ArrowRightIcon } from "@/src/components/ui/IconPrimitives";

interface ServiceListItemProps {
  service: ServiceItem;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

/**
 * Interactive numbered pill row inside the Services selector column.
 */
export function ServiceListItem({
  service,
  isSelected,
  onSelect,
}: ServiceListItemProps) {
  return (
    <button
      type="button"
      role="tab"
      id={`service-tab-${service.id}`}
      aria-selected={isSelected}
      aria-controls={`service-panel-${service.id}`}
      onClick={() => onSelect(service.id)}
      className={`group flex min-h-14 w-full items-center justify-between gap-3 rounded-full border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859] cursor-pointer ${
        isSelected
          ? "border-[#00A859] bg-[#00A859]/18 text-white shadow-[0_0_0_1px_rgba(0,168,89,0.45)]"
          : "border-white/12 bg-[#0F1C20]/70 text-[#B8C6C9] hover:border-[#00A859]/50 hover:text-white"
      }`}
    >
      <span className="flex items-center gap-3 min-w-0">
        <span
          className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
            isSelected
              ? "bg-[#00A859] text-white"
              : "bg-white/8 text-[#9DB0B5] group-hover:bg-[#00A859]/25 group-hover:text-white"
          }`}
        >
          {service.indexLabel}
        </span>
        <span className="truncate text-sm font-semibold sm:text-base">
          {service.title}
        </span>
      </span>
      <ArrowRightIcon
        className={`size-4 shrink-0 transition-transform duration-200 ${
          isSelected
            ? "translate-x-0.5 text-[#00A859]"
            : "text-[#7A8C91] group-hover:translate-x-0.5 group-hover:text-white"
        }`}
      />
    </button>
  );
}
