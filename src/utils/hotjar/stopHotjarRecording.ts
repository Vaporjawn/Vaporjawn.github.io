/**
 * Stops the Hotjar recording for the current visitor (privacy control). Does nothing when Hotjar is not loaded.
 */
export const stopHotjarRecording = (): void => {
  if (!window.hj) return;

  // Remove Hotjar tracking
  window.hj("tagRecording", ["opted-out"]);
  console.log("Hotjar recording stopped");
};
