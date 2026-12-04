import { PALETTE } from "../constants";

/**
 * Get a color for a given lane index
 * Cycles through the PALETTE array for consistent lane colors
 *
 * @param index - Lane index (0-based)
 * @returns Hex color string
 *
 * @example
 * colorForLane(0); // "#14b8a6" (teal)
 *
 * @example
 * colorForLane(8); // "#14b8a6" (wraps back to first color)
 */
export const colorForLane = (index: number): string => {
  return PALETTE[index % PALETTE.length];
};
