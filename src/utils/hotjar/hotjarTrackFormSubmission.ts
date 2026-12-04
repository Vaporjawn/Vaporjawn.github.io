import { triggerHotjarEvent } from "./triggerHotjarEvent";

/**
 * Sends a Hotjar event for a form submission.
 *
 * @param formName - Name of the form
 */
export const hotjarTrackFormSubmission = (formName: string): void => {
  triggerHotjarEvent(`form_submission_${formName}`);
};
