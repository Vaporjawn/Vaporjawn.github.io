import { trackEvent } from "./trackEvent";

// Advanced Custom Events

/**
 * Records that the visitor scrolled past a depth milestone.
 *
 * @param depth - Scroll depth as a percentage of the page (25, 50, 75 or 100)
 */
export const trackScrollDepth = (depth: number): void => {
  trackEvent({
    action: "scroll_depth",
    category: "Engagement",
    label: `${depth}%`,
    value: depth,
  });
};
