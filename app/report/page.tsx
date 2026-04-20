import { NavBar } from "@/app/components/NavBar";
import { RunReport } from "@/app/components/RunReport";
import { trackEvent } from "@/app/lib/analytics";
import {
  createReportInsights,
  sampleRunSession,
} from "@/app/lib/mock-run-session";

export default function ReportPage() {
  trackEvent("report_viewed");
  const insights = createReportInsights(sampleRunSession);

  return (
    <div className="min-h-full bg-neutral-50 dark:bg-neutral-950">
      <NavBar />
      <main className="mx-auto w-full max-w-5xl px-6 py-12">
        <section className="mb-6">
          <p className="section-label">After run</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Session report and improvement points
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-neutral-300">
            Automatically generated post-run summary for the latest marathon
            training session.
          </p>
        </section>
        <RunReport session={sampleRunSession} insights={insights} />
      </main>
    </div>
  );
}
