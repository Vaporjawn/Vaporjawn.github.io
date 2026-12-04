import type { BlogPost } from "../../types/blog";
import { parseBlogPost } from "../blogUtils";
import { slugFromPath } from "./slugFromPath";

const rawModules = import.meta.glob("../../../content/blog/*.{md,mdx}", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const allPosts: BlogPost[] = Object.entries(rawModules)
  .map(([path, raw]) => parseBlogPost(slugFromPath(path), raw))
  .filter((post) => post.published)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
