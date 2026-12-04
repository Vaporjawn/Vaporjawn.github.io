import type { BlogPost } from "../../../types/blog";
import type { ActivityEvent } from "../types";

/**
 * Maps published blog posts to timeline events. Drafts, posts without a usable date and posts dated in the future are skipped.
 *
 * @param posts - Posts from the blog loader
 * @param now - Current time in ms, injectable for tests
 * @returns One event per post
 */
export const blogPostsToEvents = (posts: BlogPost[], now: number = Date.now()): ActivityEvent[] =>
  posts.flatMap((post): ActivityEvent[] => {
    if (!post.published) return [];
    const stamp = /^\d{4}-\d{2}-\d{2}$/.test(post.date) ? `${post.date}T12:00:00.000Z` : post.date;
    const time = new Date(stamp).getTime();
    if (Number.isNaN(time) || time > now) return [];
    return [
      {
        id: `blog:${post.slug}`,
        createdAt: new Date(time).toISOString(),
        message: `Published: ${post.title}`,
        kind: "blog-post",
        source: "Blog",
        url: `/blog/${post.slug}`,
        internal: true,
      },
    ];
  });
