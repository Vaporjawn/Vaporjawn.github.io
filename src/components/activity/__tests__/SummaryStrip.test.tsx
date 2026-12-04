import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FreshnessLine } from "../FreshnessLine";
import { SummaryStrip } from "../SummaryStrip";
import { makeEvent } from "./makeEvent";

describe("SummaryStrip", () => {
  it("shows the figures with labels", () => {
    render(
      <SummaryStrip
        events={[makeEvent({ kind: "pr-merge", repo: "a/x" }), makeEvent({ kind: "push", repo: "b/y" })]}
        packages={[
          { name: "p", version: "1", description: "", keywords: [], weeklyDownloads: 1200 },
          { name: "q", version: "1", description: "", keywords: [], weeklyDownloads: 30 },
        ]}
        loading={false}
        githubFailed={false}
        npmFailed={false}
      />
    );
    expect(screen.getByRole("region", { name: "Activity summary" })).toBeInTheDocument();
    expect(screen.getByText("Repositories touched").nextElementSibling).toHaveTextContent("2");
    expect(screen.getByText("Weekly downloads").nextElementSibling).toHaveTextContent("1,230");
    expect(screen.getByText("PRs merged").nextElementSibling).toHaveTextContent("1");
  });

  it("says No data, not 0, when both sources failed", () => {
    render(<SummaryStrip events={[]} packages={[]} loading={false} githubFailed npmFailed />);
    expect(screen.getAllByText("No data").length).toBeGreaterThanOrEqual(4);
    expect(screen.getByText("Repositories touched").nextElementSibling).toHaveTextContent("No data");
  });

  it("shows skeletons while loading", () => {
    const { container } = render(
      <SummaryStrip events={[]} packages={[]} loading githubFailed={false} npmFailed={false} />
    );
    expect(container.querySelectorAll(".MuiSkeleton-root").length).toBeGreaterThan(0);
    expect(screen.queryByText("No data")).not.toBeInTheDocument();
  });
});

describe("FreshnessLine", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-04T12:00:00Z"));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders nothing without a fetch time", () => {
    const { container } = render(<FreshnessLine updatedAt={null} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("ticks forward as time passes", () => {
    render(<FreshnessLine updatedAt={Date.now()} />);
    expect(screen.getByText("Updated just now")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(3 * 60_000 + 1000);
    });
    expect(screen.getByText("Updated 3m ago")).toBeInTheDocument();
  });
});
