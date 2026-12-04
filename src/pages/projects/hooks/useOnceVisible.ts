import { useEffect, useRef, useState } from "react";

/**
 * Reports whether an element has come near the viewport at least once. It never flips back to
 * false, so work it gates (a network check, an image) starts once and is not repeated on scroll.
 *
 * @param rootMargin How far outside the viewport counts as near, e.g. "300px".
 * @returns A ref to attach to the element and whether it has been seen.
 */
export const useOnceVisible = (
  rootMargin = "300px"
): [React.RefObject<HTMLDivElement | null>, boolean] => {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || seen || typeof IntersectionObserver === "undefined")
      return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, seen]);

  return [ref, seen];
};
