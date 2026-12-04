import { logAnalyticsEvent } from "./logAnalyticsEvent";

/**
 * Log a project link click
 * @param projectName - Name of the project
 * @param linkType - Type of link clicked (live or github)
 * @returns Promise that resolves when logged
 */
export const logProjectClick = async (
  projectName: string,
  linkType: "live" | "github"
): Promise<void> => {
  return logAnalyticsEvent("project_click", `${projectName} - ${linkType}`, {
    linkType,
  });
};
