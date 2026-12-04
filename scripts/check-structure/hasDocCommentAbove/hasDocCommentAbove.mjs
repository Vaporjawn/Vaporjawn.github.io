/**
 * Whether a doc comment sits directly above a function: the nearest doc comment that ends before
 * the function's line starts, with nothing but whitespace between its end and the function.
 * `offset` is where the function's statement begins and `lineStart` is the start of its line.
 */
export const hasDocCommentAbove = (text, docComments, offset, lineStart) => {
  const candidate = docComments.filter((comment) => comment.end <= lineStart).at(-1);
  return Boolean(candidate) && text.slice(candidate.end, offset).trim() === '';
};
