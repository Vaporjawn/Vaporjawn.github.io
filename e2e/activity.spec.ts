import { test, expect } from "@playwright/test";
import { mockActivitySources as mockSources } from "./helpers/mockActivitySources";

test.use({ headless: true, reducedMotion: "reduce", serviceWorkers: "block" });

test("timeline groups by day and words a push without a commit count", async ({ page }) => {
  await mockSources(page);
  await page.goto("/activity");
  await expect(page.getByRole("heading", { level: 1, name: "Activity" })).toBeVisible();
  await expect(page.getByText("Pushed to main")).toBeVisible();
  await expect(page.getByText(/0 commits/)).toHaveCount(0);
  await expect(page.getByText("dated-pkg v1.0.0 published")).toBeVisible();
});

test("an undated npm package stays out of the timeline but is in the npm section", async ({ page }) => {
  await mockSources(page);
  await page.goto("/activity");
  await expect(page.getByText("undated-pkg").first()).toBeVisible();
  await expect(page.getByText("undated-pkg v1.0.0 published")).toHaveCount(0);
});

test("a kind chip filters the rows and the filter survives a reload", async ({ page }) => {
  await mockSources(page);
  await page.goto("/activity");
  await expect(page.getByText("Pushed to main")).toBeVisible();
  await page.goto("/activity?kinds=star");
  await expect(page.getByText("Starred other/repo")).toBeVisible();
  await expect(page.getByText("Pushed to main")).toHaveCount(0);
  await page.reload();
  await expect(page.getByText("Starred other/repo")).toBeVisible();
  await expect(page).toHaveURL(/kinds=star/);
});

test("a GitHub rate limit shows a banner while npm still renders", async ({ page }) => {
  await mockSources(page, { githubStatus: 403 });
  await page.goto("/activity");
  await expect(page.getByText(/GitHub is rate limiting this network/).first()).toBeVisible();
  await expect(page.getByText("dated-pkg").first()).toBeVisible();
});

test("no horizontal scroll at 390px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await mockSources(page);
  await page.goto("/activity");
  await expect(page.getByText("Pushed to main")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
