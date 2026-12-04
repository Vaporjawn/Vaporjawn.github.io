import { slugify } from "../../utils/slugify";
import { isSlugUnique } from "./isSlugUnique";

/**
 * Generate a unique slug from title
 * @param title - Blog post title
 * @returns Unique slug
 */
export const generateUniqueSlug = async (title: string): Promise<string> => {
  let slug = slugify(title);
  let counter = 1;

  while (!(await isSlugUnique(slug))) {
    slug = `${slugify(title)}-${counter}`;
    counter++;
  }

  return slug;
};
