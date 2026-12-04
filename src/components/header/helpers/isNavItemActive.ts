/**
 * Tells whether a navigation item should be marked as the current page. The home item matches only the exact home
 * path; every other item also matches the pages below it, so Blog stays active on a blog post.
 *
 * @param pathname - The current location's path
 * @param itemPath - The navigation item's path
 * @returns True when the item is the current section
 */
export const isNavItemActive = (
  pathname: string,
  itemPath: string
): boolean => {
  if (itemPath === "/") return pathname === "/";
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
};
