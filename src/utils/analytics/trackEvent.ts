interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
}

/**
 * Sends one custom event to Google Analytics. Silently does nothing when `window.gtag` is not loaded (development, blocked scripts, or before `initGA`).
 *
 * @param event - Action, category and optional label and numeric value of the event
 */
export const trackEvent = (event: AnalyticsEvent): void => {
  if (!window.gtag) return;

  window.gtag("event", event.action, {
    event_category: event.category,
    event_label: event.label,
    value: event.value,
  });
};
