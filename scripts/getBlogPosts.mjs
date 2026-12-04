import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import matter from "gray-matter";

/**
 * @typedef {Object} BlogPost
 * @property {string} slug
 * @property {string} title
 * @property {string} description
 * @property {string} date
 * @property {string} author
 * @property {string[]} tags
 */

/**
 * Read blog posts from content/blog directory
 * @returns {BlogPost[]}
 */
export const getBlogPosts = () => {
  const scriptsDirectory = path.dirname(fileURLToPath(import.meta.url));
  const blogDir = path.join(scriptsDirectory, "../content/blog");
  const files = fs.readdirSync(blogDir);

  /** @type {BlogPost[]} */
  const posts = [];

  files.forEach((file) => {
    if (file.endsWith(".md") || file.endsWith(".mdx")) {
      const raw = fs.readFileSync(path.join(blogDir, file), "utf-8");
      const slug = file.replace(/\.(md|mdx)$/, "");

      // Parsed with gray-matter (a real YAML parser, already a project dependency and
      // already used identically in src/utils/blogUtils.ts) rather than hand-rolled
      // regexes — a previous regex-based version of this function
      // (`/description:\s*["'](.+?)["']/`) silently truncated any field containing an
      // apostrophe, since `["']` matched the apostrophe itself as a closing quote
      // (e.g. "Google's Core Web Vitals" got cut to "Google").
      const { data: frontmatter } = matter(raw);
      if (frontmatter.published === false) return;

      posts.push({
        slug,
        title: frontmatter.title || slug,
        description: frontmatter.description || "",
        date: frontmatter.date || new Date().toISOString(),
        author: frontmatter.author || "Victor Williams",
        tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
      });
    }
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};
