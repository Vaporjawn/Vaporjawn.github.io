import type { Page } from "@playwright/test";

/** One text element that is below its WCAG AA contrast target. */
export interface LowContrastText {
  text: string;
  ratio: number;
  need: number;
  foreground: string;
  background: string;
}

/**
 * Walks every visible text element on the current page and returns the ones below WCAG AA (4.5:1,
 * or 3:1 for large text). The background is the page's real composited background: translucent
 * ancestors are blended up to the first opaque one. Clipped gradient text is checked stop by stop
 * against that background. Elements over a photo or a gradient fill, and the header, footer and
 * mobile bar (which have their own surfaces), cannot be measured this way and are skipped.
 *
 * @param page - A Playwright page that has finished rendering
 * @returns The failing elements, worst first
 */
export const findLowContrastText = async (
  page: Page
): Promise<LowContrastText[]> =>
  page.evaluate(() => {
    type Rgba = { r: number; g: number; b: number; a: number };
    /**
     * Parses a computed `rgb()` or `rgba()` string.
     *
     * @param value - Computed colour string
     * @returns The channels, or null
     */
    const parse = (value: string): Rgba | null => {
      const match = value.match(/rgba?\(([^)]+)\)/);
      if (!match) return null;
      const parts = match[1]
        .split(/[ ,/]+/)
        .filter(Boolean)
        .map(Number);
      return {
        r: parts[0],
        g: parts[1],
        b: parts[2],
        a: parts.length > 3 ? parts[3] : 1,
      };
    };
    /**
     * Blends a translucent colour over an opaque one.
     *
     * @param top - Foreground colour
     * @param bottom - Background colour
     * @returns The opaque result
     */
    const over = (top: Rgba, bottom: Rgba): Rgba => ({
      r: top.r * top.a + bottom.r * (1 - top.a),
      g: top.g * top.a + bottom.g * (1 - top.a),
      b: top.b * top.a + bottom.b * (1 - top.a),
      a: 1,
    });
    /**
     * Relative luminance of an opaque colour.
     *
     * @param c - Colour
     * @returns Luminance from 0 to 1
     */
    const luminance = (c: Rgba): number => {
      /**
       * Linearises one sRGB channel.
       *
       * @param v - Channel value from 0 to 255
       * @returns Linear channel value
       */
      const channel = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return (
        0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b)
      );
    };
    /**
     * WCAG contrast ratio between two opaque colours.
     *
     * @param a - First colour
     * @param b - Second colour
     * @returns Ratio from 1 to 21
     */
    const ratio = (a: Rgba, b: Rgba): number => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi + 0.05) / (lo + 0.05);
    };
    /**
     * Formats a colour for the failure message.
     *
     * @param c - Colour
     * @returns `r,g,b`
     */
    const label = (c: Rgba): string =>
      `${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)}`;

    const found: {
      text: string;
      ratio: number;
      need: number;
      foreground: string;
      background: string;
    }[] = [];
    const seen = new Set<Element>();
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = (node.textContent ?? "").trim();
      const el = node.parentElement;
      if (!text || !el || seen.has(el)) continue;
      seen.add(el);
      if (
        el.closest(
          "script,style,noscript,footer,header,nav[aria-label='Primary mobile']"
        )
      )
        continue;
      const box = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      if (
        box.width < 2 ||
        box.height < 2 ||
        style.visibility === "hidden" ||
        Number(style.opacity) === 0
      )
        continue;

      const layers: Rgba[] = [];
      let unmeasurable = false;
      for (let n: Element | null = el; n; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (cs.backgroundImage !== "none" && n !== el) unmeasurable = true;
        if (
          cs.backgroundImage.includes("gradient") &&
          n === el &&
          cs.backgroundClip !== "text"
        )
          unmeasurable = true;
        const colour = parse(cs.backgroundColor);
        if (colour && colour.a > 0) {
          layers.push(colour);
          if (colour.a >= 1) break;
        }
      }
      if (unmeasurable) continue;
      let base: Rgba = { r: 255, g: 255, b: 255, a: 1 };
      for (let i = layers.length - 1; i >= 0; i--) base = over(layers[i], base);

      const size = parseFloat(style.fontSize);
      const need =
        size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700)
          ? 3
          : 4.5;
      const clipped =
        style.backgroundClip === "text" ||
        style.webkitBackgroundClip === "text";
      const stops = clipped
        ? (style.backgroundImage.match(/rgba?\([^)]+\)/g) ?? [])
            .map(parse)
            .filter((c): c is Rgba => c !== null)
            .map((c) => over(c, base))
        : [over(parse(style.color) ?? { r: 0, g: 0, b: 0, a: 1 }, base)];
      if (!stops.length) continue;
      const worst = Math.min(...stops.map((s) => ratio(s, base)));
      if (worst < need) {
        found.push({
          text: text.slice(0, 40),
          ratio: Math.round(worst * 100) / 100,
          need,
          foreground: clipped ? "gradient" : label(stops[0]),
          background: label(base),
        });
      }
    }
    return found.sort((x, y) => x.ratio - y.ratio);
  });
