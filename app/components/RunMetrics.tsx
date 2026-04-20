import type { RunMetric } from "@/app/lib/run-contract";

type RunMetricsProps = {
  metrics: RunMetric[];
  gpsImprovement: number;
  modeLabel: string;
};

export function RunMetrics({
  metrics,
  gpsImprovement,
  modeLabel,
}: RunMetricsProps) {
  return (
    <section className="space-y-5">
      <div className="card">
        <p className="section-label">GPS Accuracy</p>
        <h2 className="mt-2 text-4xl font-semibold tracking-tight">
          {gpsImprovement}% better
        </h2>
        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
          Compared with baseline single-GPS tracking in urban routes.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {metrics.map((metric) => (
          <article key={metric.label} className="card">
            <p className="section-label">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold">{metric.value}</p>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              {metric.helperText}
            </p>
          </article>
        ))}
      </div>

      <div className="card">
        <p className="section-label">Mode</p>
        <p className="mt-2 text-lg font-medium">{modeLabel}</p>
      </div>
    </section>
  );
}
