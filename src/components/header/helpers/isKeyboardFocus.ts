/**
 * Tells whether an element received focus from the keyboard rather than a mouse click.
 *
 * @param element - The element that received focus
 * @returns True for keyboard focus; true as a safe default when the browser cannot tell
 */
export const isKeyboardFocus = (element: Element): boolean => {
  try {
    return element.matches(":focus-visible");
  } catch {
    return true;
  }
};
