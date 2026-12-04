/**
 * Tests for the pill text colour helper.
 * @module components/activity/__tests__/readableOn.test
 */

import { describe, expect, it } from "vitest";
import { contrastRatio } from "../../../theme/contrastRatio";
import { PALETTE } from "../constants";
import { readableOn } from "../utils";

describe("readableOn", () => {
  it("picks white on dark fills and near-black on light fills", () => {
    expect(readableOn("#000000")).toBe("#ffffff");
    expect(readableOn("#ffffff")).toBe("#1a1a2e");
    expect(readableOn("#84cc16")).toBe("#1a1a2e");
  });

  it.each(PALETTE)("%s reaches 4.5:1 with the colour it picks", (fill) => {
    expect(contrastRatio(fill, readableOn(fill))).toBeGreaterThanOrEqual(4.5);
  });
});
