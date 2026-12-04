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
});
