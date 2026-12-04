import type { UnifiedProject } from "../types/UnifiedProject";

const APP_LANGUAGES = ["swift", "kotlin"];
const WEB_LANGUAGES = [
  "typescript",
  "javascript",
  "html",
  "css",
  "scss",
  "vue",
  "svelte",
];
const TOOL_LANGUAGES = [
  "rust",
  "python",
  "go",
  "shell",
  "c",
  "c++",
  "c#",
  "lua",
  "java",
];

/**
 * Picks a category for a project that has none of its own, from its GitHub data. First match wins:
 * lists (an `awesome-list` topic or an `awesome-` name), packages (published to npm), apps (Swift or
 * Kotlin), web (a live site plus a web language), tool (Rust, Python, Go, Shell and similar), else other.
 * The value is "tool" (not "tools") to match the category already used in portfolio.json.
 *
 * @param project A merged project whose `category` is empty.
 */
export const deriveCategory = (
  project: Pick<
    UnifiedProject,
    "title" | "topics" | "sources" | "language" | "liveUrl" | "homepage"
  >
): string => {
  const topics = (project.topics ?? []).map((topic) => topic.toLowerCase());
  const language = project.language?.toLowerCase() ?? "";
  if (
    topics.includes("awesome-list") ||
    project.title.toLowerCase().startsWith("awesome-")
  )
    return "lists";
  if (project.sources.includes("npm")) return "packages";
  if (APP_LANGUAGES.includes(language)) return "apps";
  if ((project.liveUrl || project.homepage) && WEB_LANGUAGES.includes(language))
    return "web";
  if (TOOL_LANGUAGES.includes(language)) return "tool";
  return "other";
};
