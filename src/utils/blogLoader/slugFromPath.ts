/**
 * Turns a content file path into the blog post slug (the file name without its `.md` or `.mdx` extension).
 *
 * @param path - Path of a file under `content/blog`
 * @returns The slug
 */
export const slugFromPath = (path: string): string => {
  const fileName = path.split("/").pop() ?? path;
  return fileName.replace(/\.mdx?$/, "");
};
