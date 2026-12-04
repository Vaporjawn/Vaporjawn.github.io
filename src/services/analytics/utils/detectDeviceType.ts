import type { DeviceType } from "../types";

/**
 * Detect device type based on screen width
 * @returns Device type classification
 */
export const detectDeviceType = (): DeviceType => {
  const width = window.innerWidth;

  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
};
