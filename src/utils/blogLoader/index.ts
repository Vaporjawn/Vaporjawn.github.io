/**
 * Loads real blog post content from `content/blog/*.md` and `*.mdx` at build time.
 *
 * Replaces the hard-coded `PLACEHOLDER_POSTS` arrays that previously shipped to
 * production in `BlogListPage.tsx`/`BlogPostPage.tsx` — those never actually read the
 * real content files, so every post rendered a truncated stub ending in the literal
 * string "[Content would be loaded from MDX file in production]".
 *
 * `import.meta.glob` with `query: "?raw"` reads each file's raw text at build time
 * (Vite inlines it — no runtime fetch), and `parseBlogPost` (gray-matter) splits
 * frontmatter from the markdown body, matching the shape `BlogPostPage` already
 * expects to render with `react-markdown`.
 *
 * @module utils/blogLoader
 */
export { getAllBlogPosts } from "./getAllBlogPosts";
export { getBlogPostBySlug } from "./getBlogPostBySlug";
