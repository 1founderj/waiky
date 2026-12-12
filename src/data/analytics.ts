// Optional analytics adapter. No visitor information or inquiry text is accepted.
export type AnalyticsEvent = "whatsapp_click" | "language_change" | "tour_view" | "filter_change";
export type SafeEvent = {
  event: AnalyticsEvent;
  locale: string;
  tourId?: string;
  category?: string;
};
let receiver: ((event: SafeEvent) => void) | undefined;
export function configureAnalytics(handler: (event: SafeEvent) => void) {
  receiver = handler;
}
export function trackEvent(event: SafeEvent) {
  receiver?.(event);
}
