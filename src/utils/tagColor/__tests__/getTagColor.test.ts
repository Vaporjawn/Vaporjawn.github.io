import { describe, expect, it } from "vitest";
import { getTagColor } from "../getTagColor";
import { normalizeTagLabel } from "../normalizeTagLabel";
import { hueGap } from "./hueGap";
import { hueOf } from "./hueOf";
import { REAL_TAG_LABELS } from "./realTagLabels";

describe("getTagColor", () => {
  it("uses the brand colour for a known technology, ignoring case and spelling", () => {
    expect(getTagColor("React")).toBe("#61dafb");
    expect(getTagColor("react")).toBe("#61dafb");
    expect(getTagColor("Chrome Extensions")).toBe("#4285f4");
    expect(getTagColor("chrome-extension")).toBe("#4285f4");
    expect(getTagColor("js")).toBe(getTagColor("JavaScript"));
    expect(getTagColor("csharp")).toBe(getTagColor("C#"));
    expect(getTagColor("Node.js")).toBe(getTagColor("nodejs"));
    expect(getTagColor("Material-UI")).toBe(getTagColor("Material UI"));
  });

  it("gives real brands the colour they are known by", () => {
    expect(getTagColor("TypeScript")).toBe("#3178c6");
    expect(getTagColor("Go")).toBe("#00add8");
    expect(getTagColor("twitch")).toBe("#9146ff");
    expect(getTagColor("youtube")).toBe("#ff0000");
    expect(getTagColor("discord")).toBe("#5865f2");
    expect(getTagColor("valorant")).toBe("#fd4556");
  });

  it("gives the technologies on the featured cards their own colours", () => {
    const colors = [
      "React",
      "TypeScript",
      "Vite",
      "Vitest",
      "Playwright",
      "Material UI",
      "chess.js",
      "Stockfish.js",
    ].map(getTagColor);
    expect(new Set(colors).size).toBe(colors.length);
  });

  it("keeps a related label in its brand or topic colour family, but not identical", () => {
    for (const [related, base] of [
      ["chess-engine", "chess"],
      ["twitch-bot", "twitch"],
      ["youtube-downloader", "youtube"],
      ["discord-moosik", "discord"],
      ["python-script", "python"],
      ["csharp-library", "c#"],
    ] as const) {
      expect(getTagColor(related)).not.toBe(getTagColor(base));
      expect(
        hueGap(hueOf(getTagColor(related)), hueOf(getTagColor(base)))
      ).toBeLessThan(26);
    }
    expect(
      hueGap(
        hueOf(getTagColor("encryption-tool")),
        hueOf(getTagColor("security"))
      )
    ).toBeLessThan(26);
  });

  it("derives a stable colour from the text of an unknown label", () => {
    const first = getTagColor("zorblax");
    expect(first).toMatch(/^hsl\(/);
    expect(getTagColor("zorblax")).toBe(first);
    expect(getTagColor("quuxmog")).not.toBe(first);
  });

  it("gives every label used on the site its own colour, whatever its spelling", () => {
    const owners = new Map<string, string>();
    for (const label of REAL_TAG_LABELS) {
      const key = normalizeTagLabel(label);
      const color = getTagColor(label);
      expect(getTagColor(key)).toBe(color);
      const other = owners.get(color);
      if (other !== undefined) expect(other).toBe(key);
      owners.set(color, key);
    }
    expect(owners.size).toBeGreaterThan(500);
  });
});
