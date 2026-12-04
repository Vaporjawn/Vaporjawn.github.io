import { trackEvent } from "./trackEvent";

/**
 * Records a click on a social media link in Google Analytics.
 *
 * @param platform - Name of the social platform
 */
export const trackSocialClick = (platform: string): void => {
  trackEvent({
    action: "click_social_link",
    category: "Social",
    label: platform,
  });

};
