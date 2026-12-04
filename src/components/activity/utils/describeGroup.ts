import { getKindMeta } from "./getKindMeta";
import type { TimelineItem } from "../types";

/**
 * Writes the one-line label of a collapsed group, for example "Starred 5 repositories" or "3 pushes to Vaporjawn/site".
 *
 * @param group - A group timeline item
 * @returns Label text
 */
export const describeGroup = (group: Extract<TimelineItem, { type: "group" }>): string => {
  const count = group.events.length;
  const where = group.repo ? ` in ${group.repo}` : "";
  switch (group.kind) {
    case "star":
      return `Starred ${count} repositories`;
    case "fork":
      return `Forked ${count} repositories`;
    case "push":
      return `${count} pushes${group.repo ? ` to ${group.repo}` : ""}`;
    case "pr-open":
      return `Opened ${count} pull requests${where}`;
    case "pr-merge":
      return `Merged ${count} pull requests${where}`;
    case "pr-close":
      return `Closed ${count} pull requests${where}`;
    case "issue-open":
      return `Opened ${count} issues${where}`;
    case "issue-close":
      return `Closed ${count} issues${where}`;
    case "issue-comment":
      return `${count} comments${where}`;
    case "npm-publish":
      return `${count} versions published${group.repo ? ` of ${group.repo}` : ""}`;
    default:
      return `${count} × ${getKindMeta(group.kind).label}${where}`;
  }
};
