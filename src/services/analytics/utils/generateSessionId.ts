/**
 * Generate a unique session ID
 * @returns Session ID string
 */
export const generateSessionId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
};
