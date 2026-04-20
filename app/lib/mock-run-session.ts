import type { ReportInsight, RunMetric, RunSession } from "@/app/lib/run-contract";

export const sampleRunSession: RunSession = {
  id: "run-2026-04-15-am",
  startedAt: "2026-04-15T06:20:00+09:00",
  durationMinutes: 44,
  routeName: "Han River Morning Loop",
  mode: "precision",
  snapshot: {
    distanceKm: 10.24,
    averagePace: "4:38 /km",
    heartRateBpm: 152,
    cadenceSpm: 178,
    gpsErrorMeters: 2.4,
    baselineGpsErrorMeters: 5.1,
  },
};

export const toRunMetrics = (session: RunSession): RunMetric[] => [
  {
    label: "Distance",
    value: `${session.snapshot.distanceKm.toFixed(2)} km`,
    helperText: "Dual GPS + running sensor fused",
  },
  {
    label: "Average pace",
    value: session.snapshot.averagePace,
    helperText: "Stable in city canyon conditions",
  },
  {
    label: "Heart rate",
    value: `${session.snapshot.heartRateBpm} bpm`,
    helperText: "Current run average",
  },
  {
    label: "Cadence",
    value: `${session.snapshot.cadenceSpm} spm`,
    helperText: "Stride rhythm for efficiency",
  },
];

export const computeGpsImprovement = (session: RunSession): number => {
  const { baselineGpsErrorMeters, gpsErrorMeters } = session.snapshot;
  return Math.round(
    ((baselineGpsErrorMeters - gpsErrorMeters) / baselineGpsErrorMeters) * 100
  );
};

export const createReportInsights = (session: RunSession): ReportInsight[] => {
  const insights: ReportInsight[] = [];

  if (session.snapshot.cadenceSpm < 175) {
    insights.push({
      title: "Increase cadence slightly",
      description: "Target 176-180 spm to reduce ground contact time.",
    });
  } else {
    insights.push({
      title: "Cadence is on target",
      description: "Current rhythm is efficient for a marathon training block.",
    });
  }

  if (session.snapshot.heartRateBpm > 158) {
    insights.push({
      title: "Control effort in early laps",
      description: "Keep first 2 km easier to avoid pace drop in final segments.",
    });
  } else {
    insights.push({
      title: "Effort balance looks good",
      description: "You maintained a sustainable intensity across the run.",
    });
  }

  insights.push({
    title: "Route confidence",
    description: `GPS error reduced by ${computeGpsImprovement(session)}% compared with single-GPS baseline.`,
  });

  return insights;
};
