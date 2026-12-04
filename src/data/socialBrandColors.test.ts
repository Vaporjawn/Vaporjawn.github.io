/**
 * Tests for the brand colour map.
 * @module data/socialBrandColors.test
 */

import { describe, expect, it } from "vitest";
import { contrastRatio } from "../theme/contrastRatio";
import { getBrandColor, type SocialBrandKey } from "./socialBrandColors";

const keys: SocialBrandKey[] = [
  "github",
  "gitlab",
  "linkedin",
  "x",
  "twitter",
  "bluesky",
  "email",
  "resume",
  "npm",
  "devpost",
  "buymeacoffee",
  "reddit",
  "threads",
  "calendly",
];

describe("brand colours on the light page", () => {
  it.each(keys)(
    "%s is visible (3:1 for icons) on #f5f5f5 in light mode",
    (key) => {
      const colour = getBrandColor(key, "light");
      expect(colour).toBeDefined();
      expect(contrastRatio(colour as string, "#f5f5f5")).toBeGreaterThanOrEqual(
        3
      );
    }
  );
});
