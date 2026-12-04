import { describe, expect, it } from "vitest";
import type { BlogPost } from "../../../types/blog";
import { blogPostsToEvents, mergeActivityEvents } from "../utils";
import { makeEvent } from "./makeEvent";

/** Builds a blog post with defaults. */
const post = (overrides: Partial<BlogPost>): BlogPost => ({
  title: "Hello",
  description: "d",
  date: "2026-11-20",
  author: "Victor",
  tags: [],
  readTime: 3,
  published: true,
  slug: "hello",
  content: "",
  ...overrides,
});

describe("mergeActivityEvents", () => {
  const github = [
    { id: "g1", kind: "push" as const, repo: "a/x", message: "Pushed to main", createdAt: "2026-11-25T10:00:00.000Z" },
  ];

  it("merges sources newest first and drops npm packages that have no date", () => {
    const merged = mergeActivityEvents({
      github,
      packages: [
        { name: "dated", version: "1.0.0", description: "", publishedAt: "2026-11-30T10:00:00.000Z", keywords: [] },
        { name: "undated", version: "0.1.0", description: "", keywords: [] },
      ],
      versionEvents: [],
      blogEvents: blogPostsToEvents([post({})], Date.parse("2026-12-04")),
    });
    expect(merged.map((e) => e.id)).toEqual(["npm:dated@1.0.0", "g1", "blog:hello"]);
    expect(merged.find((e) => e.message.includes("undated"))).toBeUndefined();
    expect(merged[1].source).toBe("GitHub");
  });

  it("lets a registry version event replace the latest-publish event of the same version", () => {
    const merged = mergeActivityEvents({
      github: [],
      packages: [{ name: "p", version: "1.0.0", description: "", publishedAt: "2026-11-30T10:00:00.000Z", keywords: [] }],
      versionEvents: [
        makeEvent({ id: "npm:p@1.0.0", createdAt: "2026-11-30T10:00:05.000Z", kind: "npm-publish", source: "npm" }),
        makeEvent({ id: "npm:p@0.9.0", createdAt: "2026-11-01T10:00:00.000Z", kind: "npm-publish", source: "npm" }),
      ],
      blogEvents: [],
    });
    expect(merged).toHaveLength(2);
    expect(merged[0].createdAt).toBe("2026-11-30T10:00:05.000Z");
  });
});

describe("blogPostsToEvents", () => {
  const now = Date.parse("2026-12-04T00:00:00Z");

  it("maps published posts to internal blog events", () => {
    const [event] = blogPostsToEvents([post({})], now);
    expect(event).toMatchObject({
      id: "blog:hello",
      kind: "blog-post",
      source: "Blog",
      message: "Published: Hello",
      url: "/blog/hello",
      internal: true,
    });
  });

  it("skips drafts, future-dated posts and posts without a usable date", () => {
    const events = blogPostsToEvents(
      [
        post({ slug: "draft", published: false }),
        post({ slug: "future", date: "2027-01-01" }),
        post({ slug: "nodate", date: "" }),
        post({ slug: "garbage", date: "someday" }),
      ],
      now
    );
    expect(events).toEqual([]);
  });
});
