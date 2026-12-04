import { trackEvent } from "./trackEvent";

/**
 * Records a navigation between two pages or sections.
 *
 * @param from - Where the visitor came from
 * @param to - Where the visitor went
 */
export const trackNavigation = (from: string, to: string): void => {
  trackEvent({
    action: "navigate",
    category: "Navigation",
    label: `${from} → ${to}`,
  });
};
