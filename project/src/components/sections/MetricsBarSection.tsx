import { HERO_METRICS } from "@/src/data/showcase";
import { StatCard } from "@/src/components/ui/StatCard";

/**
 * Horizontal metrics trust bar positioned immediately beneath the white hero frame.
 */
export function MetricsBarSection() {
  return (
    <section
      aria-label="HexaDev key performance metrics"
      className="mx-auto mt-8 w-full max-w-6xl px-4 sm:mt-10 sm:px-6"
    >
      <dl className="grid grid-cols-2 divide-y divide-white/10 rounded-3xl border border-white/12 bg-[#152429] p-2 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.75)] sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:p-3">
        {HERO_METRICS.map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
      </dl>
    </section>
  );
}
