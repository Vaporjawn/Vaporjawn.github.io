import { test, expect } from "@playwright/test";
import { findLowContrastText } from "./helpers/findLowContrastText";

test.use({
  headless: true,
  serviceWorkers: "block",
  colorScheme: "light",
  reducedMotion: "reduce",
  viewport: { width: 1440, height: 900 },
});

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/blog",
  "/resume",
  "/activity",
  "/contact",
  "/privacy",
  "/terms",
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("vaporjawn-theme-mode", "light")
  );
});

for (const route of ROUTES) {
  test(`light mode: ${route} has no text below WCAG AA on a solid background`, async ({
    page,
  }) => {
    await page.goto(route);
    await page.waitForSelector("main");
    await page.waitForTimeout(800);
    expect(await findLowContrastText(page)).toEqual([]);
  });
}
