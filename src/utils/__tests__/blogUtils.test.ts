import { describe, it, expect } from "vitest";
import { parseBlogPost } from "../blogUtils";
import { slugify } from "../slugify";

describe("parseBlogPost", () => {
  it("fills safe defaults when frontmatter fields are missing", () => {
    const post = parseBlogPost("bare-post", "---\ntitle: Hello\n---\nBody text here.");
    expect(post.title).toBe("Hello");
    expect(post.tags).toEqual([]);
    expect(post.description).toBe("");
    expect(post.readTime).toBe(1);
    expect(post.published).toBe(false);
    expect(post.slug).toBe("bare-post");
  });

  it("works with no frontmatter at all", () => {
    const post = parseBlogPost("no-fm", "Just a body.");
    expect(post.title).toBe("no-fm");
    expect(post.content).toBe("Just a body.");
    expect(post.published).toBe(false);
  });

  it("normalises an unquoted YAML date to a YYYY-MM-DD string", () => {
    const post = parseBlogPost("dated", "---\ntitle: T\ndate: 2026-08-01\npublished: true\n---\nBody");
    expect(post.date).toBe("2026-08-01");
    expect(post.published).toBe(true);
  });

  it("only appends an ellipsis when the excerpt was truncated", () => {
    const short = parseBlogPost("s", "---\ntitle: T\n---\nShort body.");
    expect(short.excerpt).toBe("Short body.");
    const long = parseBlogPost("l", `---\ntitle: T\n---\n${"word ".repeat(100)}`);
    expect(long.excerpt?.endsWith("...")).toBe(true);
  });

  it("keeps link text but drops the URL in excerpts", () => {
    const post = parseBlogPost("l", "---\ntitle: T\n---\nSee [the docs](https://example.com) now.");
    expect(post.excerpt).toBe("See the docs now.");
  });
});

describe("slugify", () => {
  it("keeps the base letters of accented characters", () => {
    expect(slugify("Café Résumé")).toBe("cafe-resume");
  });

  it("still handles plain titles", () => {
    expect(slugify("Hello World! This is a Test")).toBe("hello-world-this-is-a-test");
  });
});
