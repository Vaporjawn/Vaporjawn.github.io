import { test, expect } from "@playwright/test";

test.use({ headless: true, serviceWorkers: "block" });

const DESKTOP_PAGES = [
  ["Home", /\/$/],
  ["About", /\/about$/],
  ["Services", /\/services$/],
  ["Projects", /\/projects$/],
  ["Blog", /\/blog$/],
  ["Resume", /\/resume$/],
  ["Activity", /\/activity$/],
] as const;

test.describe("Desktop navigation", () => {
  test.use({ viewport: { width: 1728, height: 900 } });

  for (const [label, url] of DESKTOP_PAGES) {
    test(`${label} link navigates and becomes the current page`, async ({
      page,
    }) => {
      await page.goto("/");
      const nav = page.getByRole("navigation", { name: "Primary" });
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(url);
      await expect(
        nav.getByRole("link", { name: label, exact: true })
      ).toHaveAttribute("aria-current", "page");
    });
  }

  test("the Contact button opens the contact page", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Contact", exact: true })
      .click();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("a nav link opens in a new tab with a modified click, which a button could not", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    const opened = context.waitForEvent("page");
    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "About", exact: true })
      .click({ modifiers: ["ControlOrMeta"] });
    expect((await opened).url()).toMatch(/\/about$/);
  });
});

for (const width of [1024, 1100, 1280, 1440, 1536, 1728]) {
  test(`the full bar fits at ${width}px with no overflow and no wrapped labels`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(
      page.getByRole("navigation", { name: "Primary" })
    ).toBeVisible();
    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      headerOverflow: (() => {
        const bar = document.querySelector("header");
        return bar ? bar.scrollWidth - bar.clientWidth : 0;
      })(),
      wrapped: Array.from(
        document.querySelectorAll("nav[aria-label='Primary'] a")
      )
        .filter((link) => link.getBoundingClientRect().height > 48)
        .map((link) => link.textContent),
    }));
    expect(layout.overflow).toBeLessThanOrEqual(0);
    expect(layout.headerOverflow).toBeLessThanOrEqual(0);
    expect(layout.wrapped).toEqual([]);
  });
}

test.describe("Mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the bottom bar navigates and More opens the rest, then closes on choosing", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("navigation", { name: "Primary", exact: true })
    ).toHaveCount(0);
    const bar = page.getByRole("navigation", { name: "Primary mobile" });
    await bar.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await bar.getByRole("button", { name: "More" }).click();
    const sheet = page.getByRole("navigation", { name: "More pages" });
    await sheet.getByRole("link", { name: "About" }).click();
    await expect(sheet).toBeHidden();
    await expect(page).toHaveURL(/\/about$/);
  });

  test("the bottom bar does not cover the footer", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const gap = await page.evaluate(() => {
      const bar = document.querySelector("nav[aria-label='Primary mobile']");
      const footer = document.querySelector("footer");
      if (!bar || !footer) return null;
      return (
        bar.getBoundingClientRect().top - footer.getBoundingClientRect().bottom
      );
    });
    expect(gap).not.toBeNull();
    expect(gap!).toBeGreaterThanOrEqual(-1);
  });

  test("the bar has no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test("the header hides while scrolling down and returns on scroll up and on keyboard focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto("/");
  const bar = page.locator("header").first();
  await expect(bar).toBeInViewport();
  await page.mouse.wheel(0, 900);
  await expect
    .poll(() => bar.evaluate((el) => el.getBoundingClientRect().bottom))
    .toBeLessThanOrEqual(0);
  await page.mouse.wheel(0, -200);
  await expect
    .poll(() => bar.evaluate((el) => el.getBoundingClientRect().bottom))
    .toBeGreaterThan(0);
  await page.mouse.wheel(0, 900);
  await expect
    .poll(() => bar.evaluate((el) => el.getBoundingClientRect().bottom))
    .toBeLessThanOrEqual(0);
  await page.keyboard.press("Tab");
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Vaporjawn" })
    .focus();
  await expect
    .poll(() => bar.evaluate((el) => el.getBoundingClientRect().bottom))
    .toBeGreaterThan(0);
});

test("the gap between the header and the page content is the same small constant at every width", async ({
  page,
}) => {
  const gaps: number[] = [];
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/about");
    const gap = await page.evaluate(() => {
      const main = document.getElementById("main-content");
      if (!main) return -1;
      const headerHeight = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--header-height"
        )
      );
      return parseFloat(getComputedStyle(main).paddingTop) - headerHeight;
    });
    gaps.push(Math.round(gap));
  }
  expect(gaps).toEqual([24, 24, 24]);
});
