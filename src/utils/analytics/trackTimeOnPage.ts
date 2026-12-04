import { trackEvent } from "./trackEvent";

/**
 * Records that the visitor stayed on the current page for a time milestone.
 *
 * @param seconds - Seconds spent on the page when the milestone was reached
 */
export const trackTimeOnPage = (seconds: number): void => {
  trackEvent({
    action: "time_on_page",
    category: "Engagement",
    label: window.location.pathname,
    value: seconds,
  });
};
