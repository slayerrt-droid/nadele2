export type RunPhase = "preRun" | "running" | "postRun";

export type RunMode = "precision" | "batterySaver";

export type RunMetric = {
  label: string;
  value: string;
  helperText: string;
};

export type MetricSnapshot = {
  distanceKm: number;
  averagePace: string;
  heartRateBpm: number;
  cadenceSpm: number;
  gpsErrorMeters: number;
  baselineGpsErrorMeters: number;
};

export type RunSession = {
  id: string;
  startedAt: string;
  durationMinutes: number;
  routeName: string;
  mode: RunMode;
  snapshot: MetricSnapshot;
};

export type ReportInsight = {
  title: string;
  description: string;
};

export type AnalyticsEvent =
  | "landing_viewed"
  | "run_dashboard_viewed"
  | "report_viewed"
  | "run_mode_changed";
