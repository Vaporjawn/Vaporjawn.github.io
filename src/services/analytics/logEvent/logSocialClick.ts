import { logAnalyticsEvent } from "./logAnalyticsEvent";

/**
 * Log a social media click
 * @param platform - Social media platform
 * @returns Promise that resolves when logged
 */
export const logSocialClick = async (platform: string): Promise<void> => {
  return logAnalyticsEvent("social_click", platform);
};
