/**
 * Generate unique filename
 * @param originalName - Original file name
 * @returns Unique filename with timestamp
 */
export const generateUniqueFilename = (originalName: string): string => {
  const timestamp = Date.now();
  const extension = originalName.split(".").pop();
  const nameWithoutExt = originalName.replace(/\.[^/.]+$/, "");
  const sanitizedName = nameWithoutExt.replace(/[^a-zA-Z0-9-_]/g, "-");
  return `${sanitizedName}-${timestamp}.${extension}`;
};
