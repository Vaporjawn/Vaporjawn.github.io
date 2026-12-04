import type { BlogPost } from "../../types/blog";
import { allPosts } from "./allPosts";

/**
 * All published blog posts, newest first.
 *
 * @example
 * ```ts
 * const posts = getAllBlogPosts();
 * ```
 */
export const getAllBlogPosts = (): BlogPost[] => allPosts;
