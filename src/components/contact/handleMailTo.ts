/**
 * Opens default email client with pre-filled subject and body
 *
 * @function handleMailTo
 * @returns {void}
 *
 * @example
 * ```tsx
 * <Button onClick={handleMailTo}>Email Me</Button>
 * ```
 */
export const handleMailTo = () => {
  const subject = encodeURIComponent("Inquiry from your portfolio site");
  const body = encodeURIComponent("Hi Victor,\n\n");
  window.location.href = `mailto:victor.williams.dev@gmail.com?subject=${subject}&body=${body}`;
};
