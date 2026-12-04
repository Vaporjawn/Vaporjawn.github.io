import type { ComponentProps } from "react";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ActivityFeed } from "../ActivityFeed";
import type { ActivityEvent, ActivityFilters } from "../types";
import { localIso } from "./localIso";
import { makeEvent } from "./makeEvent";
import { renderWithProviders } from "./renderWithProviders";

const DEFAULT: ActivityFilters = { kinds: null, source: "all", repo: "", query: "" };

const events: ActivityEvent[] = [
  makeEvent({ id: "m", kind: "pr-merge", message: "Merged PR #1: alpha", repo: "Vaporjawn/alpha" }),
  makeEvent({ id: "s1", kind: "star", message: "Starred x/one", repo: "x/one", createdAt: localIso(2026, 11, 23) }),
  makeEvent({ id: "s2", kind: "star", message: "Starred y/two", repo: "y/two", createdAt: localIso(2026, 11, 23, 9) }),
];

/** Renders the feed with spy callbacks and returns them. */
const renderFeed = (overrides: Partial<ComponentProps<typeof ActivityFeed>> = {}) => {
  const onFiltersChange = vi.fn();
  const onRetry = vi.fn();
  renderWithProviders(
    <ActivityFeed
      events={events}
      loading={false}
      error={null}
      onRetry={onRetry}
      filters={DEFAULT}
      onFiltersChange={onFiltersChange}
      {...overrides}
    />
  );
  return { onFiltersChange, onRetry };
};

describe("ActivityFeed", () => {
  it("shows signal by default, hides stars and says how many are hidden", () => {
    renderFeed();
    expect(screen.getByText("Merged PR #1: alpha")).toBeInTheDocument();
    expect(screen.queryByText("Starred x/one")).not.toBeInTheDocument();
    expect(screen.getByText("+2 hidden")).toBeInTheDocument();
    expect(screen.getByText("1 of 3 events")).toBeInTheDocument();
  });

  it("asks for the star kind when its chip is pressed", async () => {
    const { onFiltersChange } = renderFeed();
    await userEvent.click(screen.getByRole("button", { name: /Star 2/ }));
    expect(onFiltersChange).toHaveBeenCalledTimes(1);
    expect(onFiltersChange.mock.calls[0][0].kinds).toContain("star");
  });

  it("collapses revealed stars into one row", () => {
    renderFeed({ filters: { ...DEFAULT, kinds: ["pr-merge", "star"] } });
    expect(screen.getByText("Starred 2 repositories")).toBeInTheDocument();
  });

  it("shows an empty state with Clear filters when nothing matches", async () => {
    const { onFiltersChange } = renderFeed({ filters: { ...DEFAULT, query: "zzz" } });
    expect(screen.getByText("No activity matches these filters.")).toBeInTheDocument();
    const clear = screen.getAllByRole("button", { name: "Clear filters" });
    await userEvent.click(clear[clear.length - 1]);
    expect(onFiltersChange).toHaveBeenCalledWith({ kinds: null, source: "all", repo: "", query: "" });
  });

  it("offers to show all kinds when the default view hides everything", async () => {
    const { onFiltersChange } = renderFeed({ events: events.slice(1) });
    expect(screen.getByText("Everything loaded is hidden by the default filters.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Show all kinds" }));
    expect(onFiltersChange.mock.calls[0][0].kinds).toContain("star");
  });

  it("pages long feeds with a Show more button that reaches every event", async () => {
    const many = Array.from({ length: 45 }, (_, i) =>
      makeEvent({ id: `r${i}`, kind: "release", message: `Release ${i}`, repo: `o/repo${i}`, createdAt: localIso(2026, 11, 1 + (i % 28), 8, i) })
    );
    renderFeed({ events: many });
    expect(screen.getAllByRole("link", { name: /^Release / })).toHaveLength(30);
    await userEvent.click(screen.getByRole("button", { name: "Show 15 more" }));
    expect(screen.getAllByRole("link", { name: /^Release / })).toHaveLength(45);
    expect(screen.queryByRole("button", { name: /Show \d+ more/ })).not.toBeInTheDocument();
  });

  it("keeps events on screen above an error banner and retries from it", async () => {
    const { onRetry } = renderFeed({ error: "GitHub is rate limiting this network. Try again at 3:00 PM." });
    expect(screen.getByText("Merged PR #1: alpha")).toBeInTheDocument();
    expect(screen.getByText(/rate limiting/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("shows skeleton rows only while there is no data yet", () => {
    renderFeed({ events: [], loading: true });
    expect(screen.getByRole("status", { name: "Loading activity" })).toBeInTheDocument();
  });

  it("does not show skeletons over cached data that is refreshing", () => {
    renderFeed({ loading: true });
    expect(screen.queryByRole("status", { name: "Loading activity" })).not.toBeInTheDocument();
  });

  it("says there is no activity when the source worked but is empty", () => {
    renderFeed({ events: [] });
    expect(screen.getByText("No recent activity.")).toBeInTheDocument();
  });
});
