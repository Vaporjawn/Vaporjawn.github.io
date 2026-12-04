import { triggerHotjarEvent } from "./triggerHotjarEvent";

/**
 * Sends a Hotjar event for use of a feature.
 *
 * @param featureName - Name of the feature
 */
export const hotjarTrackFeatureUsage = (featureName: string): void => {
  triggerHotjarEvent(`feature_${featureName}`);
};
