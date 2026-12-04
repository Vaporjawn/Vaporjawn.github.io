import { trackEvent } from "./trackEvent";

/**
 * Records how far a visitor read a blog post in Google Analytics.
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

};
