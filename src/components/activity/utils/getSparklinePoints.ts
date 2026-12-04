/**
 * Scales a series to points inside a width by height box, leaving a 2px margin. A flat or all-zero series sits on the bottom edge and a single value is stretched into a horizontal line.
 *
 * @param values - Series, oldest first
 * @param width - Box width in px
 * @param height - Box height in px
 * @returns [x, y] pairs, empty for an empty series
 */
export const getSparklinePoints = (values: number[], width: number, height: number): Array<[number, number]> => {
  if (values.length === 0) return [];
  const pad = 2;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min;
  const usable = height - pad * 2;
  /** Converts a value to a y coordinate; a flat series sits on the bottom edge. */
  const toY = (v: number) => (span === 0 ? height - pad : height - pad - ((v - min) / span) * usable);
  if (values.length === 1) return [[0, toY(values[0])], [width, toY(values[0])]];
  return values.map((v, i): [number, number] => [(i / (values.length - 1)) * width, toY(v)]);
};
