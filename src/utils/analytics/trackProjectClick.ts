import { logProjectClick as logFirestoreProjectClick } from "../../services/analytics";
import { trackEvent } from "./trackEvent";

/**
 * Records a click on a project's live site or GitHub link, in Google Analytics and in Firestore.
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

  // Log to Firestore
  logFirestoreProjectClick(projectName, linkType).catch((error) => {
    console.error("[Analytics] Failed to log project click to Firestore:", error);
  });
};
