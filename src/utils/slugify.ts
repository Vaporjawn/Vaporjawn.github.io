/**
 * URL slug generation utility
 * @module utils/slugify
 */

/**
 * Convert a string to a URL-friendly slug
 * @param text - Text to convert to slug
 * @returns URL-friendly slug
 * @example
 * slugify("Hello World! This is a Test") // "hello-world-this-is-a-test"
 */
export const slugify = (text: string): string => {
  return text
    .toString()
    .normalize("NFKD") // split accented letters into base letter + combining mark
    .replace(/[\u0300-\u036f]/g, "") // drop the combining marks ("é" -> "e")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")           // Replace spaces with -
    .replace(/[^\w-]+/g, "")        // Remove all non-word chars
    .replace(/--+/g, "-")           // Replace multiple - with single -
    .replace(/^-+/, "")             // Trim - from start of text
    .replace(/-+$/, "");            // Trim - from end of text
};
