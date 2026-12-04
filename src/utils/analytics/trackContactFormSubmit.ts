import { logContactSubmit as logFirestoreContactSubmit } from "../../services/analytics";
import { trackEvent } from "./trackEvent";

/**
 * Records a contact form submission attempt in Google Analytics, and only successful submissions in Firestore.
 *
 * @param success - Whether the submission succeeded
 */
export const trackContactFormSubmit = (success: boolean): void => {
  trackEvent({
    action: "submit_contact_form",
    category: "Contact",
    label: success ? "Success" : "Error",
  });

  // Log to Firestore (only count successful submissions)
  if (success) {
    logFirestoreContactSubmit("contact").catch((error) => {
      console.error("[Analytics] Failed to log contact submit to Firestore:", error);
    });
  }
};
