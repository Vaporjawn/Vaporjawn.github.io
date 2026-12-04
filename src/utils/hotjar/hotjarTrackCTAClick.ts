import { triggerHotjarEvent } from "./triggerHotjarEvent";

/**
 * Sends a Hotjar event for a call-to-action click.
 *
 * @param ctaName - Label of the call to action
 */
export const hotjarTrackCTAClick = (ctaName: string): void => {
  triggerHotjarEvent(`cta_click_${ctaName}`);
};
