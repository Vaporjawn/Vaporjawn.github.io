import { describe, expect, it } from "vitest";
import { sanitizeDescription } from "../sanitizeDescription";

describe("sanitizeDescription", () => {
  it("strips a leading pair of replacement characters (the env-audit case)", () => {
    expect(sanitizeDescription("�� A comprehensive scanner")).toBe(
      "A comprehensive scanner"
    );
  });

  it("collapses whitespace and trims", () => {
    expect(sanitizeDescription("  a   b\n c  ")).toBe("a b c");
  });

  it("returns an empty string for missing input or input that was only noise", () => {
    expect(sanitizeDescription(undefined)).toBe("");
    expect(sanitizeDescription(null)).toBe("");
    expect(sanitizeDescription("��")).toBe("");
  });

  it("leaves valid emoji and text untouched", () => {
    expect(sanitizeDescription("Fast \u{1F680} tool")).toBe(
      "Fast \u{1F680} tool"
    );
  });
});
