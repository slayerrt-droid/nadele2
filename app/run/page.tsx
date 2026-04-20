import { NavBar } from "@/app/components/NavBar";
import { RunMetrics } from "@/app/components/RunMetrics";
import { trackEvent } from "@/app/lib/analytics";
import {
  computeGpsImprovement,
  sampleRunSession,
  toRunMetrics,
} from "@/app/lib/mock-run-session";

const modeLabelMap = {
  precision: "Precision mode (dual GPS active)",
  batterySaver: "Battery saver mode",
};

export default function RunPage() {
  trackEvent("run_dashboard_viewed");

  const metrics = toRunMetrics(sampleRunSession);
  const gpsImprovement = computeGpsImprovement(sampleRunSession);
  const modeLabel = modeLabelMap[sampleRunSession.mode];

  return (
    <div className="min-h-full bg-neutral-50 dark:bg-neutral-950">
      <NavBar />
      <main className="mx-auto w-full max-w-5xl px-6 py-12">
        <section className="mb-6">
          <p className="section-label">During run</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Live dual GPS dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-neutral-300">
            Sample session for `{sampleRunSession.routeName}` with fused sensor
            data and real-time metrics.
          </p>
        </section>
        <RunMetrics
          metrics={metrics}
          gpsImprovement={gpsImprovement}
          modeLabel={modeLabel}
        />
      </main>
    </div>
  );
}
