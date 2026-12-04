import { triggerHotjarEvent } from "./triggerHotjarEvent";
import { tagHotjarRecording } from "./tagHotjarRecording";

/**
 * Sends a Hotjar event for an error the visitor hit.
 *
 * @param errorType - Kind of error
 */
export const hotjarTrackError = (errorType: string): void => {
  triggerHotjarEvent(`error_${errorType}`);
  tagHotjarRecording(["error", errorType]);
};
