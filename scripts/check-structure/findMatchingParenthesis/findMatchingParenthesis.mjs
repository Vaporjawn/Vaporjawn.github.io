/**
 * Given the offset of an opening parenthesis in already-masked text, returns the offset of the
 * parenthesis that closes it, or -1 if it never closes. Counting depth (instead of searching for
 * the next closing parenthesis) is what lets a parameter list contain types and default values
 * with parentheses of their own, such as `(callback: () => void)`.
 */
export const findMatchingParenthesis = (masked, openIndex) => {
  let depth = 0;
  for (let index = openIndex; index < masked.length; index += 1) {
    if (masked[index] === '(') depth += 1;
    else if (masked[index] === ')') {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  return -1;
};
