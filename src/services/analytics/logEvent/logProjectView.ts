import { logAnalyticsEvent } from "./logAnalyticsEvent";

/**
 * Log a project view event
 * @param projectName - Name of the project viewed
 * @returns Promise that resolves when logged
 */
export const logProjectView = async (projectName: string): Promise<void> => {
  return logAnalyticsEvent("project_view", projectName);
};
