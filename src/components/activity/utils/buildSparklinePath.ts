import { getSparklinePoints } from "./getSparklinePoints";

/**
 * Builds the SVG path "d" string for a sparkline.
 *
 * @param values - Series, oldest first
 * @param width - Box width in px
 * @param height - Box height in px
 * @returns Path data, empty for an empty series
 */
export const buildSparklinePath = (values: number[], width: number, height: number): string =>
  getSparklinePoints(values, width, height)
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
