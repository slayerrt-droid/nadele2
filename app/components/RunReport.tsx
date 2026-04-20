import type { ReportInsight, RunSession } from "@/app/lib/run-contract";

type RunReportProps = {
  session: RunSession;
  insights: ReportInsight[];
};

export function RunReport({ session, insights }: RunReportProps) {
  return (
    <section className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <article className="card">
          <p className="section-label">Total distance</p>
          <p className="mt-2 text-3xl font-semibold">
            {session.snapshot.distanceKm.toFixed(2)} km
          </p>
        </article>
        <article className="card">
          <p className="section-label">Average pace</p>
          <p className="mt-2 text-3xl font-semibold">
            {session.snapshot.averagePace}
          </p>
        </article>
        <article className="card">
          <p className="section-label">Peak heart rate</p>
          <p className="mt-2 text-3xl font-semibold">
            {session.snapshot.heartRateBpm + 11} bpm
          </p>
        </article>
        <article className="card">
          <p className="section-label">Cadence trend</p>
          <p className="mt-2 text-3xl font-semibold">
            {session.snapshot.cadenceSpm - 2} - {session.snapshot.cadenceSpm + 3} spm
          </p>
        </article>
      </div>

      <div className="card">
        <p className="section-label">Suggested improvements</p>
        <ul className="mt-4 space-y-3">
          {insights.map((insight) => (
            <li key={insight.title} className="rounded-xl border border-black/10 p-3 dark:border-white/15">
              <p className="text-base font-semibold">{insight.title}</p>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                {insight.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
