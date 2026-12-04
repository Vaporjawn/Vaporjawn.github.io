import type { GithubEventRaw } from "./GithubEventRaw";
import type { GithubActivityItem } from "./GithubActivityItem";
import type { GithubActivityKind } from "./GithubActivityKind";

/**
 * Maps one raw GitHub events API entry to the activity item shown on the activity page, picking its kind and label from the event type. Push events are labelled by branch only, because the public events feed no longer lists commits.
 *
 * @param e - Raw event from the GitHub API
 * @returns The normalized activity item
 */
export const classifyGithubEvent = (e: GithubEventRaw): GithubActivityItem => {
  const { type, created_at, repo: repoObj } = e;
  const repo = repoObj?.name || "unknown";
  const createdAt = created_at;
  const base: Omit<GithubActivityItem, "message" | "kind"> = {
    id: e.id,
    repo,
    createdAt,
    url: undefined,
  };

  // Default fallbacks
  let kind: GithubActivityKind = "other";
  let message = type;
  let url: string | undefined = undefined;

  switch (type) {
    case "PushEvent": {
      kind = "push";
      const branch = e.payload?.ref?.replace(/^refs\/heads\//, "") || "main";
      const { before, head } = e.payload ?? {};
      message = `Pushed to ${branch}`;
      url =
        before && head
          ? `https://github.com/${repo}/compare/${before}...${head}`
          : `https://github.com/${repo}/commits/${branch}`;
      break;
    }
    case "PullRequestEvent": {
      const action = e.payload?.action;
      const prNumber = e.payload?.number || e.payload?.pull_request?.number;
      url = e.payload?.pull_request?.html_url;
      if (action === "opened") {
        kind = "pr-open";
        message = `Opened PR #${prNumber} in ${repo}`;
      } else if (action === "closed" && e.payload?.pull_request?.merged) {
        kind = "pr-merge";
        message = `Merged PR #${prNumber} in ${repo}`;
      } else if (action === "closed") {
        kind = "pr-close";
        message = `Closed PR #${prNumber} in ${repo}`;
      } else {
        kind = "other";
        message = `PR ${action} #${prNumber} in ${repo}`;
      }
      break;
    }
    case "ReleaseEvent": {
      kind = "release";
      const tag = e.payload?.release?.tag_name;
      url = e.payload?.release?.html_url;
      message = `Published release ${tag || "(untagged)"} in ${repo}`;
      break;
    }
    case "ForkEvent": {
      kind = "fork";
      url = e.payload?.forkee?.html_url;
      message = `Forked ${repo}`;
      break;
    }
    case "WatchEvent": {
      kind = "star";
      message = `Starred ${repo}`;
      url = `https://github.com/${repo}`;
      break;
    }
    case "IssuesEvent": {
      const action = e.payload?.action;
      const issueNumber = e.payload?.issue?.number;
      url = e.payload?.issue?.html_url;
      if (action === "opened") {
        kind = "issue-open";
        message = `Opened issue #${issueNumber} in ${repo}`;
      } else if (action === "closed") {
        kind = "issue-close";
        message = `Closed issue #${issueNumber} in ${repo}`;
      } else {
        kind = "other";
        message = `Issue ${action} #${issueNumber} in ${repo}`;
      }
      break;
    }
    case "IssueCommentEvent": {
      kind = "issue-comment";
      const issueNumber = e.payload?.issue?.number;
      url = e.payload?.comment?.html_url || e.payload?.issue?.html_url;
      message = `Commented on issue #${issueNumber} in ${repo}`;
      break;
    }
    default: {
      kind = "other";
      message = type.replace(/Event$/, "") + ` in ${repo}`;
      url = `https://github.com/${repo}`;
    }
  }

  return { ...base, kind, message, url };
};
