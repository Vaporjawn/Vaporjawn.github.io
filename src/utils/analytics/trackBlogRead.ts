import { logBlogRead as logFirestoreBlogRead } from "../../services/analytics";
import { trackEvent } from "./trackEvent";

/**
 * Records how far a visitor read a blog post, in Google Analytics and in Firestore.
 *
 * @param postTitle - Title of the post
 * @param readPercentage - Percentage of the post that was read
 */
export const trackBlogRead = (postTitle: string, readPercentage: number): void => {
  trackEvent({
    action: "read_blog",
    category: "Blog",
    label: postTitle,
    value: readPercentage,
  });

  // Log to Firestore (simplified - just track that it was read)
  logFirestoreBlogRead(postTitle).catch((error) => {
    console.error("[Analytics] Failed to log blog read to Firestore:", error);
  });
};
