/**
 * Sanitize page path for storage
 * @param path - URL path
 * @returns Sanitized path
 */
export const sanitizePath = (path: string): string => {
  // Remove query parameters and hash
  return path.split("?")[0].split("#")[0];
};
