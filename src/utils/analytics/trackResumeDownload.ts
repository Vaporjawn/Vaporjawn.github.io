import { logResumeDownload as logFirestoreResumeDownload } from "../../services/analytics";
import { trackEvent } from "./trackEvent";

/**
 * Records a resume PDF download, in Google Analytics and in Firestore.
 */
export const trackResumeDownload = (): void => {
  trackEvent({
    action: "download_resume",
    category: "Resume",
    label: "PDF Download",
  });

  // Log to Firestore
  logFirestoreResumeDownload().catch((error) => {
    console.error("[Analytics] Failed to log resume download to Firestore:", error);
  });
};
