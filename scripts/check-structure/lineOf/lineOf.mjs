/** The 1-based line number of a character offset in `text`, for pointing a report at the right line. */
export const lineOf = (text, offset) => text.slice(0, offset).split('\n').length;
