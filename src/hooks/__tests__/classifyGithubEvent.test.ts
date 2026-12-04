import { describe, expect, it } from "vitest";
import { classifyGithubEvent } from "../useGithubActivity";
import type { GithubEventRaw } from "../useGithubActivity";

const base = { id: "1", created_at: "2026-12-03T10:00:00Z", repo: { name: "Vaporjawn/site", url: "u" } };

describe("classifyGithubEvent", () => {
  it("labels a push by branch and never claims a commit count", () => {
    const item = classifyGithubEvent({
      ...base,
      type: "PushEvent",
      payload: { ref: "refs/heads/main", before: "aaa", head: "bbb" },
    } as GithubEventRaw);
    expect(item.kind).toBe("push");
    expect(item.message).toBe("Pushed to main");
    expect(item.message).not.toMatch(/commit/);
    expect(item.url).toBe("https://github.com/Vaporjawn/site/compare/aaa...bbb");
  });

  it("keeps slashes in branch names and falls back to the branch URL without shas", () => {
    const item = classifyGithubEvent({ ...base, type: "PushEvent", payload: { ref: "refs/heads/feature/x" } } as GithubEventRaw);
    expect(item.message).toBe("Pushed to feature/x");
    expect(item.url).toBe("https://github.com/Vaporjawn/site/commits/feature/x");
  });

  it("separates merged, closed and opened pull requests", () => {
    /** Classifies a pull request event with the given action. */
    const pr = (action: string, merged?: boolean) =>
      classifyGithubEvent({ ...base, type: "PullRequestEvent", payload: { action, number: 7, pull_request: { merged, html_url: "h" } } } as GithubEventRaw);
    expect(pr("opened").kind).toBe("pr-open");
    expect(pr("closed", true).kind).toBe("pr-merge");
    expect(pr("closed", false)).toMatchObject({ kind: "pr-close", message: "Closed PR #7 in Vaporjawn/site" });
    expect(pr("labeled").kind).toBe("other");
  });

  it("separates opened and closed issues", () => {
    /** Classifies an issue event with the given action. */
    const issue = (action: string) =>
      classifyGithubEvent({ ...base, type: "IssuesEvent", payload: { action, issue: { number: 9, html_url: "h" } } } as GithubEventRaw);
    expect(issue("opened").kind).toBe("issue-open");
    expect(issue("closed")).toMatchObject({ kind: "issue-close", message: "Closed issue #9 in Vaporjawn/site" });
    expect(issue("labeled").kind).toBe("other");
  });

  it("maps stars, forks, releases and unknown types", () => {
    expect(classifyGithubEvent({ ...base, type: "WatchEvent" } as GithubEventRaw).kind).toBe("star");
    expect(classifyGithubEvent({ ...base, type: "ForkEvent", payload: { forkee: { html_url: "f" } } } as GithubEventRaw).kind).toBe("fork");
    expect(classifyGithubEvent({ ...base, type: "ReleaseEvent", payload: { release: { tag_name: "v1" } } } as GithubEventRaw).message).toBe("Published release v1 in Vaporjawn/site");
    expect(classifyGithubEvent({ ...base, type: "CreateEvent" } as GithubEventRaw)).toMatchObject({ kind: "other", message: "Create in Vaporjawn/site" });
  });
});
