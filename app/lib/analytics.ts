import type { AnalyticsEvent } from "@/app/lib/run-contract";

type AnalyticsPayload = Record<string, string | number | boolean>;

export const trackEvent = (
  eventName: AnalyticsEvent,
  payload: AnalyticsPayload = {}
): void => {
  // Keep MVP analytics transport lightweight until a vendor SDK is selected.
  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", eventName, payload);
  }
};
