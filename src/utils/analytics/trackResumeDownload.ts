import { trackEvent } from "./trackEvent";

/**
 * Records a resume PDF download in Google Analytics.
 */
export const trackResumeDownload = (): void => {
  trackEvent({
    action: "download_resume",
    category: "Resume",
    label: "PDF Download",
  });

};
