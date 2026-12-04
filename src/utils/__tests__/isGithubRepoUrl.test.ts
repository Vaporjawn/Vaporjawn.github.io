import { describe, expect, test } from "vitest";
import { isGithubRepoUrl } from "../isGithubRepoUrl";

describe("isGithubRepoUrl", () => {
  test("flags github.com repo and readme URLs", () => {
    expect(isGithubRepoUrl("https://github.com/Vaporjawn/universities#readme")).toBe(true);
    expect(isGithubRepoUrl("https://www.github.com/Vaporjawn/snapple-facts")).toBe(true);
    expect(isGithubRepoUrl("HTTPS://GitHub.com/x/y")).toBe(true);
  });

  test("does not flag live sites, including GitHub Pages hosts", () => {
    expect(isGithubRepoUrl("https://vaporjawn.dev/Vaporjawn/")).toBe(false);
    expect(isGithubRepoUrl("https://vaporjawn.github.io/snapple-facts/")).toBe(false);
    expect(isGithubRepoUrl("https://esperantaskanaduko.com/open-source/x/")).toBe(false);
    expect(isGithubRepoUrl("https://notgithub.com/x")).toBe(false);
  });

  test("handles empty and unparseable input", () => {
    expect(isGithubRepoUrl(undefined)).toBe(false);
    expect(isGithubRepoUrl(null)).toBe(false);
    expect(isGithubRepoUrl("")).toBe(false);
    expect(isGithubRepoUrl("not a url")).toBe(false);
  });
});
