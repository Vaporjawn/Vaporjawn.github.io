import { trackEvent } from "./trackEvent";

/**
 * Records a click on a link that leaves the site.
 *
 * @param url - Destination URL
 * @param linkText - Visible text of the link
 */
export const trackExternalLink = (url: string, linkText: string): void => {
  trackEvent({
    action: "click_external_link",
    category: "External",
    label: `${linkText} - ${url}`,
  });
};
