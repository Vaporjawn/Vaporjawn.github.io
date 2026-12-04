import { useEffect } from "react";

/**
 * Focuses an input when "/" is pressed anywhere on the page, unless the person is already typing
 * in a field or holding a modifier key.
 *
 * @param inputRef Ref of the input to focus.
 */
export const useSlashToFocus = (
  inputRef: React.RefObject<HTMLInputElement | null>
): void => {
  useEffect(() => {
    /** Focuses the input for a bare "/" keypress outside any text field. */
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey)
        return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      )
        return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [inputRef]);
};
