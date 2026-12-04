import { readFileSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { createVaporwaveTheme } from "../../theme/theme";
import { PortfolioProvider } from "../../contexts/PortfolioContext";
import { socialLinks } from "../../data/socialLinks";
import { useGithubRepos } from "../../hooks/useGithubRepos";
import { formatRelativeTime } from "./utils/formatRelativeTime";
import { quickLinks, services, socialGroups } from "./constants";
import Footer from "./footer";

vi.mock("../../hooks/useGithubRepos", () => ({ useGithubRepos: vi.fn() }));

describe("Footer component", () => {
  const mockedUseGithubRepos = vi.mocked(useGithubRepos);

  /**
   * Sets what the mocked repository hook returns for the next render.
   *
   * @param state - Partial hook state, merged over an idle, empty default
   */
  const setRepos = (state: Partial<ReturnType<typeof useGithubRepos>>) => {
    mockedUseGithubRepos.mockReturnValue({
      repos: [],
      loading: false,
      error: null,
      refresh: vi.fn(),
      lastUpdated: 1,
      ...state,
    });
  };

  /**
   * Makes `window.matchMedia` report a match for the queries the predicate accepts.
   *
   * @param matches - Predicate that receives the media query string
   */
  const setMatchMedia = (matches: (query: string) => boolean) => {
    window.matchMedia = ((query: string) => ({
      matches: matches(query),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })) as unknown as typeof window.matchMedia;
  };

  /**
   * Renders the real footer inside the router, theme and portfolio providers it needs.
   */
  const renderFooter = () =>
    render(
      <BrowserRouter>
        <ThemeProvider theme={createVaporwaveTheme("dark")}>
          <PortfolioProvider>
            <Footer />
          </PortfolioProvider>
        </ThemeProvider>
      </BrowserRouter>
    );

  beforeEach(() => {
    setRepos({});
    setMatchMedia(() => false);
  });

  describe("content", () => {
    test("renders the footer landmark, brand, email link and copyright", () => {
      renderFooter();
      expect(screen.getByRole("contentinfo")).toBeTruthy();
      expect(screen.getByText("Vaporjawn")).toBeTruthy();
      expect(screen.getByText("victor.williams.dev@gmail.com").closest("a")?.getAttribute("href")).toBe(
        "mailto:victor.williams.dev@gmail.com"
      );
      expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} Victor Williams`))).toBeTruthy();
    });

    test("renders every quick link and the legal links with their paths", () => {
      renderFooter();
      const nav = screen.getByRole("navigation", { name: "Quick Links" });
      for (const link of quickLinks) {
        expect(within(nav).getByRole("link", { name: link.label }).getAttribute("href")).toBe(link.path);
      }
      expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe("/privacy");
      expect(screen.getByRole("link", { name: "Terms of Service" }).getAttribute("href")).toBe("/terms");
    });

    test("renders every service as a link to a package card", () => {
      renderFooter();
      const nav = screen.getByRole("navigation", { name: "Services" });
      for (const service of services) {
        const link = within(nav).getByRole("link", { name: service.label });
        expect(link.getAttribute("href")).toBe(service.path);
        expect(service.path).toMatch(/^\/services#(consultation|development|leadership)$/);
      }
    });

    test("every service path points at a registered route and a real card id", () => {
      const router = readFileSync("src/router.tsx", "utf8");
      const page = readFileSync("src/pages/services/servicesPage.tsx", "utf8");
      for (const service of services) {
        const [path, hash] = service.path.split("#");
        expect(router).toContain(`path="${path}"`);
        expect(page).toContain(`id: "${hash}"`);
      }
    });

    test("every quick link and service shows its own icon", () => {
      renderFooter();
      for (const [name, links] of [["Quick Links", quickLinks], ["Services", services]] as const) {
        const nav = screen.getByRole("navigation", { name });
        for (const link of links) {
          expect(link.icon).toBeTruthy();
          expect(within(nav).getByRole("link", { name: link.label }).querySelector("svg")).toBeTruthy();
        }
      }
    });

    test("each icon is unique within its column", () => {
      for (const links of [quickLinks, services]) {
        const icons = links.map((link) => link.icon);
        expect(new Set(icons).size).toBe(icons.length);
      }
    });

    test("links to the RSS feed and the contact page", () => {
      renderFooter();
      expect(screen.getByRole("link", { name: "RSS feed" }).getAttribute("href")).toBe("/rss.xml");
      expect(screen.getByRole("link", { name: /Open to work/ }).getAttribute("href")).toBe("/contact");
    });
  });

  describe("social icons", () => {
    test("shows every link exactly once, under its labelled cluster", () => {
      renderFooter();
      for (const { group, label } of socialGroups) {
        const cluster = screen.getByRole("group", { name: label });
        const expected = socialLinks.filter((link) => link.group === group);
        expect(expected.length).toBeGreaterThan(0);
        for (const link of expected) {
          expect(within(cluster).getAllByLabelText(link.label)).toHaveLength(1);
        }
      }
    });

    test("every social link belongs to a known group", () => {
      const known = socialGroups.map(({ group }) => group);
      for (const link of socialLinks) {
        expect(known).toContain(link.group);
      }
    });

    test("external links open in a new tab safely and the internal one is a router link", () => {
      renderFooter();
      const github = screen.getByLabelText("GitHub");
      expect(github.getAttribute("target")).toBe("_blank");
      expect(github.getAttribute("rel")).toBe("noopener noreferrer");
      const resume = within(screen.getByRole("group", { name: "Connect" })).getByLabelText("Resume");
      expect(resume.tagName).toBe("A");
      expect(resume.getAttribute("href")).toBe("/resume");
      expect(resume.querySelector("button")).toBeNull();
    });
  });

  describe("back to top", () => {
    test("scrolls smoothly to the top", () => {
      const scrollTo = vi.fn();
      window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
      renderFooter();
      fireEvent.click(screen.getByRole("button", { name: "Back to top" }));
      expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    });

    test("scrolls instantly when reduced motion is preferred", () => {
      const scrollTo = vi.fn();
      window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
      setMatchMedia((query) => query.includes("prefers-reduced-motion"));
      renderFooter();
      fireEvent.click(screen.getByRole("button", { name: "Back to top" }));
      expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
    });
  });

  describe("last-pushed strip", () => {
    test("shows the most recently pushed repository", () => {
      setRepos({
        repos: [
          { id: 1, name: "older", fullName: "v/older", htmlUrl: "https://example.com/older", stargazersCount: 0, forksCount: 0, updatedAt: "2026-01-01T00:00:00Z", pushedAt: "2026-01-01T00:00:00Z" },
          { id: 2, name: "newest", fullName: "v/newest", htmlUrl: "https://example.com/newest", stargazersCount: 0, forksCount: 0, updatedAt: "2026-02-01T00:00:00Z", pushedAt: "2026-12-01T00:00:00Z" },
        ],
      });
      renderFooter();
      const strip = screen.getByTestId("footer-now-strip");
      expect(within(strip).getByRole("link", { name: "newest" }).getAttribute("href")).toBe("https://example.com/newest");
      expect(within(strip).queryByText("older")).toBeNull();
    });

    test("reserves space while the first result is pending", () => {
      setRepos({ loading: true, lastUpdated: null });
      renderFooter();
      expect(screen.getByTestId("footer-now-placeholder")).toBeTruthy();
      expect(screen.queryByTestId("footer-now-strip")).toBeNull();
    });

    test("renders nothing on error and the rest of the footer still renders", () => {
      setRepos({ error: "GitHub repos fetch failed: 403", lastUpdated: null });
      renderFooter();
      expect(screen.queryByTestId("footer-now-strip")).toBeNull();
      expect(screen.queryByTestId("footer-now-placeholder")).toBeNull();
      expect(screen.getByRole("contentinfo")).toBeTruthy();
    });

    test("renders nothing when the lookup finished with no repositories", () => {
      setRepos({ repos: [], lastUpdated: 5 });
      renderFooter();
      expect(screen.queryByTestId("footer-now-strip")).toBeNull();
      expect(screen.queryByTestId("footer-now-placeholder")).toBeNull();
    });
  });

  describe("on mobile", () => {
    beforeEach(() => {
      setMatchMedia((query) => query.includes("max-width"));
    });

    test("collapses Quick Links and Services into closed accordions", () => {
      renderFooter();
      expect(screen.getByRole("button", { name: "Quick Links" }).getAttribute("aria-expanded")).toBe("false");
      expect(screen.getByRole("button", { name: "Services" }).getAttribute("aria-expanded")).toBe("false");
      expect(screen.queryByRole("link", { name: "Projects" })).toBeNull();
      expect(screen.queryByRole("link", { name: "Web Development" })).toBeNull();
    });

    test("opens a panel on click and shows its links", () => {
      renderFooter();
      fireEvent.click(screen.getByRole("button", { name: "Quick Links" }));
      expect(screen.getByRole("button", { name: "Quick Links" }).getAttribute("aria-expanded")).toBe("true");
      expect(screen.getByRole("link", { name: "Projects" }).getAttribute("href")).toBe("/projects");
    });
  });

  describe("formatRelativeTime", () => {
    const now = Date.parse("2026-12-03T12:00:00Z");

    test.each([
      ["2026-12-03T11:59:30Z", "just now"],
      ["2026-12-03T11:00:00Z", "1 hour ago"],
      ["2026-12-01T12:00:00Z", "2 days ago"],
      ["2026-11-19T12:00:00Z", "2 weeks ago"],
      ["2025-12-03T12:00:00Z", "last year"],
    ])("formats %s as %s", (iso, expected) => {
      expect(formatRelativeTime(iso, now)).toBe(expected);
    });

    test("returns an empty string for an unparseable timestamp", () => {
      expect(formatRelativeTime("not a date", now)).toBe("");
    });

    test("never describes a future timestamp as negative", () => {
      expect(formatRelativeTime("2027-01-01T00:00:00Z", now)).toBe("just now");
    });
  });
});
