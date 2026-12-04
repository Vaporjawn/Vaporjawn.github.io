import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test } from "vitest";
import { mockViewport } from "./testing/mockViewport";
import { renderHeader } from "./testing/renderHeader";

describe("Header on a wide screen", () => {
  beforeEach(() => mockViewport(1400));

  test("shows the seven page links in a Primary nav and a Contact button, with no bottom bar", () => {
    renderHeader("/");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    const labels = within(nav)
      .getAllByRole("link")
      .map((link) => link.textContent);
    expect(labels).toEqual([
      "Home",
      "About",
      "Services",
      "Projects",
      "Blog",
      "Resume",
      "Activity",
    ]);
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact"
    );
    expect(
      screen.queryByRole("navigation", { name: "Primary mobile" })
    ).not.toBeInTheDocument();
  });

  test("renders real links with hrefs", () => {
    renderHeader("/");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    expect(within(nav).getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/projects"
    );
    expect(screen.getByRole("link", { name: "Vaporjawn" })).toHaveAttribute(
      "href",
      "/"
    );
  });

  test("marks only the current page, and keeps Blog current on a blog post", () => {
    renderHeader("/about");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    expect(within(nav).getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current"
    );
  });

  test("keeps the section link current on a page below it", () => {
    renderHeader("/blog/some-post");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    expect(within(nav).getByRole("link", { name: "Blog" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  test("marks the Contact button current on the contact page", () => {
    renderHeader("/contact");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  test("clicking a link navigates", async () => {
    renderHeader("/");
    await userEvent.click(screen.getByRole("link", { name: "Projects" }));
    expect(screen.getByTestId("location")).toHaveTextContent("/projects");
  });

  test("the theme menu shows the current choice and reports a new one", async () => {
    const { onThemePreferenceChange } = renderHeader("/", "light");
    await userEvent.click(screen.getByRole("button", { name: "Theme: Light" }));
    expect(
      screen.getByRole("menuitemradio", { name: "Light" })
    ).toHaveAttribute("aria-checked", "true");
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Dark" }));
    expect(onThemePreferenceChange).toHaveBeenCalledWith("dark");
  });
});

describe("Header breakpoint", () => {
  test("uses the bottom bar at 1023px (just below the theme's lg breakpoint)", () => {
    mockViewport(1023);
    renderHeader("/");
    expect(
      screen.queryByRole("navigation", { name: "Primary" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Primary mobile" })
    ).toBeInTheDocument();
  });

  test("uses the full bar at 1024px (the theme's lg breakpoint)", () => {
    mockViewport(1024);
    renderHeader("/");
    expect(
      screen.getByRole("navigation", { name: "Primary" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: "Primary mobile" })
    ).not.toBeInTheDocument();
  });
});

describe("Header on a phone", () => {
  beforeEach(() => mockViewport(390));

  test("shows four pages and a More button in the bottom bar, and keeps the theme menu in the top bar", () => {
    renderHeader("/");
    const bar = screen.getByRole("navigation", { name: "Primary mobile" });
    expect(
      within(bar)
        .getAllByRole("link")
        .map((link) => link.textContent)
    ).toEqual(["Home", "Projects", "Blog", "Contact"]);
    expect(
      within(bar).getByRole("button", { name: "More" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Theme: System" })
    ).toBeInTheDocument();
  });

  test("More opens a sheet with the other pages, and choosing one navigates and closes it", async () => {
    renderHeader("/");
    await userEvent.click(screen.getByRole("button", { name: "More" }));
    const sheet = await screen.findByRole("navigation", { name: "More pages" });
    expect(
      within(sheet)
        .getAllByRole("link")
        .map((link) => link.textContent)
    ).toEqual(["About", "Services", "Resume", "Activity"]);
    await userEvent.click(within(sheet).getByRole("link", { name: "About" }));
    expect(screen.getByTestId("location")).toHaveTextContent("/about");
    await waitFor(() =>
      expect(
        screen.queryByRole("navigation", { name: "More pages" })
      ).not.toBeInTheDocument()
    );
  });

  test("marks the current bottom-bar page", () => {
    renderHeader("/projects");
    const bar = screen.getByRole("navigation", { name: "Primary mobile" });
    expect(within(bar).getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  test("marks More as current on a page that lives in the sheet", () => {
    renderHeader("/resume");
    const bar = screen.getByRole("navigation", { name: "Primary mobile" });
    expect(within(bar).getByRole("button", { name: "More" })).toHaveAttribute(
      "aria-current",
      "true"
    );
  });
});
