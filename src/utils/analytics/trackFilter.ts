import { trackEvent } from "./trackEvent";

/**
 * Records a filter being applied to a list.
 *
 * @param filterType - What is being filtered (for example a category)
 * @param filterValue - The chosen filter value
 */
export const trackFilter = (filterType: string, filterValue: string): void => {
  trackEvent({
    action: "apply_filter",
    category: "Filter",
    label: `${filterType}: ${filterValue}`,
  });
};
