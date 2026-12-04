import { trackEvent } from "./trackEvent";

/**
 * Records a call-to-action button click.
 *
 * @param ctaName - Label of the call to action
 * @param location - Where on the page the button was
 */
export const trackCTAClick = (ctaName: string, location: string): void => {
  trackEvent({
    action: "click_cta",
    category: "Conversion",
    label: `${ctaName} - ${location}`,
  });
};
