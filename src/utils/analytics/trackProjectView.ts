import { logProjectView as logFirestoreProjectView } from "../../services/analytics";
import { trackEvent } from "./trackEvent";

/**
 * Records that a project card was viewed, in Google Analytics and in Firestore.
 *
 * @param projectName - Display name of the project
 */
export const trackProjectView = (projectName: string): void => {
  trackEvent({
    action: "view_project",
    category: "Projects",
    label: projectName,
  });

  // Log to Firestore
  logFirestoreProjectView(projectName).catch((error) => {
    console.error("[Analytics] Failed to log project view to Firestore:", error);
  });
};
