import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Timeline } from "../Timeline";
import { collapseRuns } from "../utils";
import { localIso } from "./localIso";
import { makeEvent } from "./makeEvent";
import { renderWithProviders } from "./renderWithProviders";

const NOW = new Date(2026, 11, 4, 15, 0);

describe("Timeline", () => {
  it("renders day headings, messages and external links that open in a new tab", () => {
    const items = collapseRuns([
      makeEvent({ id: "a", message: "Merged PR #4: thing", kind: "pr-merge", createdAt: localIso(2026, 12, 4, 9) }),
      makeEvent({ id: "b", message: "Published release v1", kind: "release", createdAt: localIso(2026, 12, 3, 9) }),
    ]);
    renderWithProviders(<Timeline items={items} now={NOW} />);
    expect(screen.getByRole("heading", { name: "Today" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Yesterday" })).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "Merged PR #4: thing" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("links blog posts to the site route, not a new tab", () => {
    const items = collapseRuns([
      makeEvent({ id: "p", kind: "blog-post", source: "Blog", message: "Published: Hello", url: "/blog/hello", internal: true, repo: undefined }),
    ]);
    renderWithProviders(<Timeline items={items} now={NOW} />);
    const link = screen.getByRole("link", { name: "Published: Hello" });
    expect(link).toHaveAttribute("href", "/blog/hello");
    expect(link).not.toHaveAttribute("target");
  });

  it("collapses a run into one row and expands it on request", async () => {
    const items = collapseRuns([
      makeEvent({ id: "c1", message: "Fix the header" }),
      makeEvent({ id: "c2", message: "Add the footer" }),
      makeEvent({ id: "c3", message: "Tidy the tests" }),
    ]);
    renderWithProviders(<Timeline items={items} now={NOW} />);
    expect(screen.getByText("3 pushes to Vaporjawn/site")).toBeInTheDocument();
    expect(screen.queryByText("Fix the header")).not.toBeInTheDocument();
    const button = screen.getByRole("button", { name: "Show 3" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(button);
    expect(screen.getByRole("button", { name: "Hide details" })).toHaveAttribute("aria-expanded", "true");
    const list = screen.getByText("Fix the header").closest("ul") as HTMLElement;
    for (const message of ["Fix the header", "Add the footer", "Tidy the tests"]) {
      expect(within(list).getByRole("link", { name: message })).toBeInTheDocument();
    }
  });

  it("shows the exact local time in a tooltip target and a datetime attribute", () => {
    const createdAt = localIso(2026, 12, 4, 9);
    renderWithProviders(<Timeline items={collapseRuns([makeEvent({ createdAt })])} now={NOW} />);
    expect(document.querySelector(`time[datetime="${createdAt}"]`)).not.toBeNull();
  });
});
