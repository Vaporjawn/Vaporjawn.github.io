import { logAnalyticsEvent } from "./logAnalyticsEvent";

/**
 * Log a contact form submission
 * @param formType - Type of contact form
 * @returns Promise that resolves when logged
 */
export const logContactSubmit = async (formType: string = "contact"): Promise<void> => {
  return logAnalyticsEvent("contact_submit", formType);
};
