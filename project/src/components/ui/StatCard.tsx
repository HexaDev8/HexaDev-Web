import type { MetricItem } from "@/src/types/agency";

interface StatCardProps {
  metric: MetricItem;
}

/**
 * Single trust metric tile inside the MetricsBarSection.
 */
export function StatCard({ metric }: StatCardProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl px-4 py-4 text-center sm:px-6">
      <dd className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        <span className="text-[#00A859]">{metric.value.slice(0, -1)}</span>
        <span>{metric.value.slice(-1)}</span>
      </dd>
      <dt className="mt-1 text-sm font-semibold text-[#E8F2EF]">{metric.label}</dt>
      <span className="mt-0.5 text-xs text-[#91A4A8]">{metric.detail}</span>
    </div>
  );
}
