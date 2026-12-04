import { trackEvent } from "./trackEvent";

/**
 * Records a newsletter signup.
 *
 * @param source - Where the signup form was shown
 */
export const trackNewsletterSignup = (source: string): void => {
  trackEvent({
    action: "signup_newsletter",
    category: "Conversion",
    label: source,
  });
};
