/**
 * Tags the current Hotjar recording with labels so it can be found later.
 *
 * @param tags - Labels to attach
 */
export const tagHotjarRecording = (tags: string[]): void => {
  const { hj } = window;
  if (!hj) return;

  tags.forEach((tag) => {
    hj("tagRecording", [tag]);
  });
};
