import { trackEvent } from "./trackEvent";

/**
 * Records a contact form submission attempt in Google Analytics.
 *
 * @param success - Whether the submission succeeded
 */
export const trackContactFormSubmit = (success: boolean): void => {
  trackEvent({
    action: "submit_contact_form",
    category: "Contact",
    label: success ? "Success" : "Error",
  });

};
