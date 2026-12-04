import { trackEvent } from "./trackEvent";

/**
 * Records that a project card was viewed in Google Analytics.
 *
 * @param projectName - Display name of the project
 */
export const trackProjectView = (projectName: string): void => {
  trackEvent({
    action: "view_project",
    category: "Projects",
    label: projectName,
  });

};
