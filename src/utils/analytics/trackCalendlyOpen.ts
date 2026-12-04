import { trackEvent } from "./trackEvent";

/**
 * Records the visitor opening the Calendly scheduling widget.
 */
export const trackCalendlyOpen = (): void => {
  trackEvent({
    action: "open_calendly",
    category: "Conversion",
    label: "Schedule Meeting",
  });
};
