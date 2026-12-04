import { trackEvent } from "./trackEvent";

/**
 * Records a search with the number of results it returned.
 *
 * @param query - The search text
 * @param resultsCount - How many results were found
 */
export const trackSearch = (query: string, resultsCount: number): void => {
  trackEvent({
    action: "search",
    category: "Search",
    label: query,
    value: resultsCount,
  });
};
