import type { BlogPost } from "../../types/blog";
import { allPosts } from "./allPosts";

/**
 * A single published blog post by slug, or `undefined` if no matching published
 * post exists.
 *
 * @example
 * ```ts
 * const post = getBlogPostBySlug("building-modern-portfolio");
 * ```
 */
export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  allPosts.find((post) => post.slug === slug);
