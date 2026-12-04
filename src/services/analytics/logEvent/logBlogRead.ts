import { logAnalyticsEvent } from "./logAnalyticsEvent";

/**
 * Log a blog post read
 * @param postTitle - Blog post title
 * @returns Promise that resolves when logged
 */
export const logBlogRead = async (postTitle: string): Promise<void> => {
  return logAnalyticsEvent("blog_read", postTitle);
};
