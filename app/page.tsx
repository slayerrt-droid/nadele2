import Link from "next/link";
import { NavBar } from "@/app/components/NavBar";
import { trackEvent } from "@/app/lib/analytics";

export default function Home() {
  trackEvent("landing_viewed");

  return (
    <div className="min-h-full bg-[radial-gradient(circle_at_top,#f4f7ff,transparent_35%),radial-gradient(circle_at_bottom,#f8f8f8,transparent_45%)] dark:bg-[radial-gradient(circle_at_top,#192235,transparent_35%),radial-gradient(circle_at_bottom,#0b0b0b,transparent_45%)]">
      <NavBar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
        <section className="card p-10">
          <p className="section-label">For marathon-focused professionals</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Dual GPS confidence in every run.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600 dark:text-neutral-300">
            RunPro combines dual GPS positioning with cadence-aware running
            sensors to reduce route distortion and improve trust in distance and
            pace records.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/run" className="button-primary">
              Start run dashboard
            </Link>
            <Link href="/report" className="button-secondary">
              View sample report
            </Link>
          </div>
        </section>

        <section className="grid gap-3 sm:grid-cols-2">
          <article className="card">
            <p className="section-label">Core MVP capability</p>
            <p className="mt-2 text-xl font-semibold">Dual GPS tracking</p>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              Targeting at least 50% error reduction in dense urban routes.
            </p>
          </article>
          <article className="card">
            <p className="section-label">Post-run clarity</p>
            <p className="mt-2 text-xl font-semibold">Automatic run report</p>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              Pace, cadence, heart-rate and route confidence in one summary.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}
