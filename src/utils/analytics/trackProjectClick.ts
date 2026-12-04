import { trackEvent } from "./trackEvent";

/**
 * Records a click on a project's live site or GitHub link in Google Analytics.
 *
 * @param projectName - Display name of the project
 * @param linkType - Which link was clicked
 */
export const trackProjectClick = (projectName: string, linkType: "live" | "github"): void => {
  trackEvent({
    action: "click_project_link",
    category: "Projects",
    label: `${projectName} - ${linkType}`,
  });

};
