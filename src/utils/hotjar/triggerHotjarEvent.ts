/**
 * Sends a named event to Hotjar. Does nothing when Hotjar is not loaded.
 *
 * @param eventName - Name of the event
 */
export const triggerHotjarEvent = (eventName: string): void => {
  if (!window.hj) return;

  window.hj("event", eventName);
};
