import { describe, expect, it } from "vitest";
import { buildSparklinePath, getSparklinePoints } from "../utils";

describe("sparkline", () => {
  it("returns nothing for an empty series", () => {
    expect(getSparklinePoints([], 80, 24)).toEqual([]);
    expect(buildSparklinePath([], 80, 24)).toBe("");
  });

  it("puts an all-zero series on the bottom edge", () => {
    const points = getSparklinePoints([0, 0, 0], 80, 24);
    expect(points.map(([, y]) => y)).toEqual([22, 22, 22]);
  });

  it("stretches a single value into a flat line across the width", () => {
    expect(getSparklinePoints([5], 80, 24)).toEqual([[0, 22], [80, 22]]);
  });

  it("maps the minimum to the bottom and the maximum to the top", () => {
    const points = getSparklinePoints([1, 3, 2], 40, 24);
    expect(points[0]).toEqual([0, 22]);
    expect(points[1]).toEqual([20, 2]);
    expect(points[2][0]).toBe(40);
  });

  it("builds a move-then-line path", () => {
    expect(buildSparklinePath([0, 1], 10, 10)).toBe("M0.0 8.0 L10.0 2.0");
  });
});
