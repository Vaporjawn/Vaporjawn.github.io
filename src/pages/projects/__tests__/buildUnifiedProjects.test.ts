import { describe, expect, it } from "vitest";
import { buildUnifiedProjects } from "../functions/buildUnifiedProjects";
import { FALLBACK_GITHUB_DESCRIPTION } from "../constants/fallbackDescription";

const repo = {
  id: 1,
  name: "env-audit",
  fullName: "vaporjawn/env-audit",
  description: "�� A comprehensive scanner",
  htmlUrl: "https://github.com/vaporjawn/env-audit",
  stargazersCount: 2,
  forksCount: 0,
  language: "TypeScript",
  topics: ["env"],
  updatedAt: "2026-01-01T00:00:00Z",
  pushedAt: "2026-02-01T00:00:00Z",
};

describe("buildUnifiedProjects", () => {
  it("strips replacement characters from GitHub descriptions (the env-audit case)", () => {
    const [entry] = buildUnifiedProjects({ githubRepos: [repo] });
    expect(entry.description).toBe("A comprehensive scanner");
  });

  it("falls back to the placeholder description and keeps language and topics", () => {
    const [entry] = buildUnifiedProjects({
      githubRepos: [{ ...repo, description: undefined }],
    });
    expect(entry.description).toBe(FALLBACK_GITHUB_DESCRIPTION);
    expect(entry.language).toBe("TypeScript");
    expect(entry.topics).toEqual(["env"]);
  });

  it("uses the most recent timestamp as last activity", () => {
    const [entry] = buildUnifiedProjects({ githubRepos: [repo] });
    expect(entry.lastActivityAt).toBe("2026-02-01T00:00:00Z");
  });

  it("merges an npm package into the matching GitHub repo by repository URL", () => {
    const entries = buildUnifiedProjects({
      githubRepos: [repo],
      npmPackages: [
        {
          name: "env-audit",
          version: "1.0.0",
          description: "",
          keywords: [],
          repository: "git+https://github.com/vaporjawn/env-audit.git",
          weeklyDownloads: 5,
        },
      ],
    });
    expect(entries).toHaveLength(1);
    expect(entries[0].npm?.version).toBe("1.0.0");
    expect(entries[0].downloadsPerWeek).toBe(5);
  });

  it("carries the new GitHub fields and builds the preview image from the repo URL", () => {
    const [entry] = buildUnifiedProjects({
      githubRepos: [
        {
          ...repo,
          // A name with no captured screenshot, so the GitHub social image is the fallback.
          name: "unlisted-repo",
          forksCount: 4,
          createdAt: "2024-03-01T00:00:00Z",
          archived: true,
          licenseSpdx: "MIT",
          openIssuesCount: 2,
        },
      ],
    });
    expect(entry).toMatchObject({
      forks: 4,
      createdAt: "2024-03-01T00:00:00Z",
      archived: true,
      license: "MIT",
      openIssues: 2,
      image: "https://opengraph.githubassets.com/1/vaporjawn/env-audit",
    });
  });

  it("derives a category for GitHub-only repos but keeps a portfolio category", () => {
    const entries = buildUnifiedProjects({
      githubRepos: [
        {
          ...repo,
          id: 2,
          name: "awesome-lists",
          htmlUrl: "https://github.com/vaporjawn/awesome-lists",
        },
        {
          ...repo,
          id: 3,
          name: "tool",
          language: "Rust",
          htmlUrl: "https://github.com/vaporjawn/tool",
        },
      ],
      projects: [
        {
          id: "p",
          title: "Tool Pro",
          description: "d",
          longDescription: "Long write-up",
          image: "/assets/images/missing.jpg",
          technologies: [],
          featured: true,
          status: "completed",
          category: "gaming",
          githubUrl: "https://github.com/vaporjawn/tool",
        },
      ],
    });
    expect(entries.find((e) => e.title === "awesome-lists")?.category).toBe(
      "lists"
    );
    const merged = entries.find((e) => e.title === "tool");
    expect(merged?.category).toBe("gaming");
    expect(merged?.longDescription).toBe("Long write-up");
    // A local image path is ignored (the files do not exist); the GitHub preview is used.
    expect(merged?.image).toBe(
      "https://opengraph.githubassets.com/1/vaporjawn/tool"
    );
  });

  it("uses an absolute https portfolio image when there is one", () => {
    const [entry] = buildUnifiedProjects({
      projects: [
        {
          id: "p",
          title: "P",
          description: "d",
          longDescription: "",
          image: "https://img.example/p.png",
          technologies: [],
          featured: false,
          status: "planned",
          category: "web",
        },
      ],
    });
    expect(entry.image).toBe("https://img.example/p.png");
  });
});
