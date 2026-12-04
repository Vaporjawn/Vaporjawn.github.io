import { describe, expect, it } from "vitest";
import { getTagColor } from "../functions/getTagColor";

describe("getTagColor", () => {
  it("uses the brand colour for a known technology, ignoring case and spelling", () => {
    expect(getTagColor("React")).toBe("#61dafb");
    expect(getTagColor("react")).toBe("#61dafb");
    expect(getTagColor("Chrome Extensions")).toBe("#4285f4");
    expect(getTagColor("chrome-extension")).toBe("#4285f4");
    expect(getTagColor("js")).toBe(getTagColor("JavaScript"));
    expect(getTagColor("csharp")).toBe(getTagColor("C#"));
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

  it("colours a topic by what it is about", () => {
    expect(getTagColor("chess-engine")).toBe(getTagColor("chess"));
    expect(getTagColor("twitch-bot")).toBe("#9146ff");
    expect(getTagColor("youtube-downloader")).toBe("#ff0000");
    expect(getTagColor("encryption-tool")).toBe(getTagColor("security"));
    expect(getTagColor("esperanto-learning")).toBe(
      getTagColor("language-learning")
    );
  });

  it("derives a stable colour from the text of an unknown label", () => {
    const first = getTagColor("zorblax");
    expect(first).toMatch(/^hsl\(\d+ 62% 50%\)$/);
    expect(getTagColor("zorblax")).toBe(first);
    expect(getTagColor("quuxmog")).not.toBe(first);
  });
});
