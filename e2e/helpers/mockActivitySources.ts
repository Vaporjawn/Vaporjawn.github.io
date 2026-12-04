import type { Page } from "@playwright/test";
import { hoursAgo } from "./hoursAgo";

/**
 * Stubs every network source the activity page reads so a test never touches the real GitHub or npm.
 *
 * @param page - Playwright page
 * @param options - `githubStatus` makes the GitHub events request fail with that status
 */
export const mockActivitySources = async (page: Page, options: { githubStatus?: number } = {}) => {
  await page.route("**/data/activity.json", (route) => route.fulfill({ status: 404, body: "not found" }));
  await page.route("https://api.github.com/**", (route) => {
    if (options.githubStatus) {
      const reset = String(Math.floor(Date.now() / 1000) + 600);
      return route.fulfill({ status: options.githubStatus, headers: { "x-ratelimit-reset": reset }, body: "{}" });
    }
    const push = { id: "1", type: "PushEvent", created_at: hoursAgo(2), repo: { name: "Vaporjawn/site", url: "u" }, payload: { ref: "refs/heads/main", before: "aaa", head: "bbb" } };
    const star = { id: "2", type: "WatchEvent", created_at: hoursAgo(3), repo: { name: "other/repo", url: "u" }, payload: {} };
    return route.fulfill({ json: [push, star] });
  });
  await page.route("https://registry.npmjs.org/-/v1/search**", (route) =>
    route.fulfill({
      json: {
        objects: [
          { package: { name: "dated-pkg", version: "1.0.0", description: "d", date: hoursAgo(30), links: { npm: "https://www.npmjs.com/package/dated-pkg" }, keywords: [] } },
          { package: { name: "undated-pkg", version: "1.0.0", description: "u", links: { npm: "https://www.npmjs.com/package/undated-pkg" }, keywords: [] } },
        ],
      },
    })
  );
  await page.route("https://registry.npmjs.org/dated-pkg", (route) =>
    route.fulfill({ json: { time: { created: hoursAgo(300), modified: hoursAgo(30), "1.0.0": hoursAgo(30) } } })
  );
  await page.route("https://registry.npmjs.org/undated-pkg", (route) => route.fulfill({ json: { time: {} } }));
  await page.route("https://api.npmjs.org/**", (route) =>
    route.fulfill({ json: { downloads: 10, start: "2026-11-01", end: "2026-11-30", package: "x" } })
  );
};
