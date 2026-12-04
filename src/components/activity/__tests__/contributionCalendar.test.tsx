import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContributionCalendar } from "../ContributionCalendar";
import { currentStreak } from "../ContributionCalendar/currentStreak";
import { levelForCount } from "../ContributionCalendar/levelForCount";
import { longestStreak } from "../ContributionCalendar/longestStreak";
import { weeksFromDays } from "../ContributionCalendar/weeksFromDays";

/** Builds one contribution day. */
const day = (date: string, count: number) => ({ date, count });

describe("contribution calendar helpers", () => {
  it("levelForCount scales against the busiest day", () => {
    expect(levelForCount(0, 10)).toBe(0);
    expect(levelForCount(1, 10)).toBe(1);
    expect(levelForCount(5, 10)).toBe(2);
    expect(levelForCount(7, 10)).toBe(3);
    expect(levelForCount(10, 10)).toBe(4);
    expect(levelForCount(3, 0)).toBe(0);
  });

  it("weeksFromDays pads the first week to a Sunday start and the last week to seven slots", () => {
    // 2026-12-02 is a Wednesday
    const weeks = weeksFromDays([day("2026-12-02", 1), day("2026-12-03", 2), day("2026-12-04", 3)]);
    expect(weeks).toHaveLength(1);
    expect(weeks[0].map((d) => d?.date ?? null)).toEqual([null, null, null, "2026-12-02", "2026-12-03", "2026-12-04", null]);
    expect(weeksFromDays([])).toEqual([]);
  });

  it("currentStreak lets an empty today pass until the day is over", () => {
    const days = [day("2026-12-01", 2), day("2026-12-02", 1), day("2026-12-03", 4), day("2026-12-04", 0)];
    expect(currentStreak(days, "2026-12-04")).toBe(3);
    expect(currentStreak([...days.slice(0, 3), day("2026-12-04", 5)], "2026-12-04")).toBe(4);
  });

  it("currentStreak resets after a gap and treats missing days as zero", () => {
    expect(currentStreak([day("2026-12-01", 1), day("2026-12-03", 1)], "2026-12-04")).toBe(1);
    expect(currentStreak([day("2026-11-01", 1)], "2026-12-04")).toBe(0);
  });

  it("longestStreak counts across a year boundary", () => {
    const days = [day("2026-12-29", 1), day("2026-12-30", 1), day("2026-12-31", 2), day("2027-01-01", 1), day("2027-01-03", 9)];
    expect(longestStreak(days)).toBe(4);
    expect(longestStreak([day("2026-01-01", 0)])).toBe(0);
  });
});

describe("ContributionCalendar", () => {
  it("draws nothing when there is no data", () => {
    const { container } = render(<ContributionCalendar days={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("shows streaks, the total, a cell tooltip and screen reader weekly totals", () => {
    render(
      <ContributionCalendar
        days={[day("2026-12-01", 2), day("2026-12-02", 3), day("2026-12-03", 0)]}
        todayKey="2026-12-03"
      />
    );
    expect(screen.getByRole("heading", { name: "Contributions" })).toBeInTheDocument();
    expect(screen.getAllByText("2 days")).toHaveLength(2); // current and longest streak
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText(/3 contributions on/)).toBeInTheDocument();
    expect(screen.getByText(/Week of 2026-12-01: 5 contributions/)).toBeInTheDocument();
  });
});
