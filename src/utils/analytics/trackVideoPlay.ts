import { trackEvent } from "./trackEvent";

/**
 * Records a video being played.
 *
 * @param videoTitle - Title of the video
 */
export const trackVideoPlay = (videoTitle: string): void => {
  trackEvent({
    action: "play_video",
    category: "Media",
    label: videoTitle,
  });
};
