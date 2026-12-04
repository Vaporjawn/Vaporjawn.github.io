import { logAnalyticsEvent } from "./logAnalyticsEvent";

/**
 * Log a resume download
 * @returns Promise that resolves when logged
 */
export const logResumeDownload = async (): Promise<void> => {
  return logAnalyticsEvent("resume_download", "Resume PDF");
};
