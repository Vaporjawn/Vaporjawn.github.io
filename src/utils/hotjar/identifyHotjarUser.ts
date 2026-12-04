/**
 * Identifies the current visitor to Hotjar so recordings can be tied to a user. Does nothing when Hotjar is not loaded.
 *
 * @param userId - Identifier for the visitor
 * @param attributes - Extra attributes to store with the visitor
 */
export const identifyHotjarUser = (userId: string, attributes?: Record<string, unknown>): void => {
  if (!window.hj) return;

  window.hj("identify", userId, attributes);
};
