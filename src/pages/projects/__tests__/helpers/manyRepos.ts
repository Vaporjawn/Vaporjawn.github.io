import { makeRepo } from "./makeRepo";

/**
 * Builds n repos named repo-01, repo-02 and so on, all TypeScript with a "react" topic.
 *
 * @param n How many repos.
 */
export const manyRepos = (n: number) =>
  Array.from({ length: n }, (_, i) => ({
    ...makeRepo(i + 1, `repo-${String(i + 1).padStart(2, "0")}`),
    language: "TypeScript",
    topics: ["react"],
  }));
