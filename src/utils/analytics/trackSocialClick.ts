import { logSocialClick as logFirestoreSocialClick } from "../../services/analytics";
import { trackEvent } from "./trackEvent";

/**
 * Records a click on a social media link, in Google Analytics and in Firestore.
 *
 * @param platform - Name of the social platform
 */
export const trackSocialClick = (platform: string): void => {
  trackEvent({
    action: "click_social_link",
    category: "Social",
    label: platform,
  });

  // Log to Firestore
  logFirestoreSocialClick(platform).catch((error) => {
    console.error("[Analytics] Failed to log social click to Firestore:", error);
  });
};
