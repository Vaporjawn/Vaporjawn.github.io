import { describe, expect, it } from "vitest";
import { getDemoPreviewImage } from "../functions/getDemoPreviewImage";
import { buildUnifiedProjects } from "../functions/buildUnifiedProjects";

describe("getDemoPreviewImage", () => {
  it("finds a screenshot by repository name, ignoring case", () => {
    expect(getDemoPreviewImage("Snapple-Facts")).toBe(
      "/project-previews/snapple-facts.jpg"
    );
  });

  it("returns undefined for projects without a screenshot and for prototype keys", () => {
    expect(getDemoPreviewImage("Android-Image-Resizer")).toBeUndefined();
    expect(getDemoPreviewImage("constructor")).toBeUndefined();
  });

  it("is used by the unified list ahead of the GitHub social image", () => {
    const repo = {
      id: 1,
      name: "snapple-facts",
      htmlUrl: "https://github.com/Vaporjawn/snapple-facts",
      stargazersCount: 0,
      forksCount: 0,
      topics: [],
    };
    const list = buildUnifiedProjects({
      githubRepos: [repo as never],
      projects: [],
      npmPackages: [],
      devpostProjects: [],
    } as never);
    expect(list[0]?.image).toBe("/project-previews/snapple-facts.jpg");
  });
});
