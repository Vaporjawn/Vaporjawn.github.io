import { getBlogPostBySlug } from "./getBlogPostBySlug";

/**
 * Check if a slug is unique
 * @param slug - Slug to check
 * @param excludeId - Blog post ID to exclude from check (for updates)
 * @returns True if slug is unique
 */
export const isSlugUnique = async (slug: string, excludeId?: string): Promise<boolean> => {
  const existingPost = await getBlogPostBySlug(slug);

  if (!existingPost) {
    return true;
  }

  // If we're updating and the slug belongs to the same post, it's valid
  return excludeId !== undefined && existingPost.id === excludeId;
};
