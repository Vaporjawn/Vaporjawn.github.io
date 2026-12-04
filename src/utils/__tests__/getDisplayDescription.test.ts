import { describe, expect, test } from "vitest";
import { getDisplayDescription } from "../getDisplayDescription";

describe("getDisplayDescription", () => {
  test("strips replacement characters and bold markers from a garbled GitHub description", () => {
    expect(
      getDisplayDescription("�**�** A comprehensive environment variable scanner"),
    ).toBe("A comprehensive environment variable scanner");
  });

  test("collapses whitespace", () => {
    expect(getDisplayDescription("  a   regex \n playground ")).toBe("a regex playground");
  });

  test("replaces the generic GitHub placeholder", () => {
    expect(getDisplayDescription("GitHub repository")).toBe("No description provided yet.");
  });

  test("replaces empty, whitespace-only, null and undefined values", () => {
    expect(getDisplayDescription("")).toBe("No description provided yet.");
    expect(getDisplayDescription("   ")).toBe("No description provided yet.");
    expect(getDisplayDescription(null)).toBe("No description provided yet.");
    expect(getDisplayDescription(undefined)).toBe("No description provided yet.");
  });

  test("a description that is only garbage counts as empty", () => {
    expect(getDisplayDescription("�**�**")).toBe("No description provided yet.");
  });

  test("leaves a normal description unchanged", () => {
    expect(getDisplayDescription("A regex playground for testing")).toBe(
      "A regex playground for testing",
    );
  });
});
