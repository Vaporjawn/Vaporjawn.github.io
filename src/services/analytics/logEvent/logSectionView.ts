import { logAnalyticsEvent } from "./logAnalyticsEvent";

/**
 * Log a section view (e.g., scrolling to a section)
 * @param sectionName - Name of the section viewed
 * @returns Promise that resolves when logged
 */
export const logSectionView = async (sectionName: string): Promise<void> => {
  return logAnalyticsEvent("section_view", sectionName);
};
