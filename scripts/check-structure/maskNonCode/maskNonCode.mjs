/**
 * Returns `text` with the contents of line comments, block comments, and string and template
 * literals replaced by spaces, keeping every newline and every character offset unchanged. The
 * structure checker searches this masked copy for code shapes, so a `function` keyword or an
 * arrow inside a comment or a string can never be mistaken for real code, while offsets still
 * line up with the original text for reporting line numbers and finding leading doc comments.
 *
 * Block comments that open with a double asterisk are reported separately as `docComments`
 * (start and end offsets), because the checker must know where documentation sits.
 */
export const maskNonCode = (text) => {
  const masked = text.split('');
  const docComments = [];
  /** Replaces every character in `[from, to)` with a space, except newlines, so offsets and line numbers survive. */
  const blank = (from, to) => {
    for (let index = from; index < to; index += 1) if (masked[index] !== '\n') masked[index] = ' ';
  };

  let index = 0;
  while (index < text.length) {
    const char = text[index];
    const pair = text.slice(index, index + 2);

    if (pair === '//') {
      const end = text.indexOf('\n', index);
      const stop = end === -1 ? text.length : end;
      blank(index, stop);
      index = stop;
    } else if (pair === '/*') {
      const end = text.indexOf('*/', index + 2);
      const stop = end === -1 ? text.length : end + 2;
      if (text.slice(index, index + 3) === '/**' && text[index + 3] !== '/') docComments.push({ start: index, end: stop });
      blank(index, stop);
      index = stop;
    } else if (char === "'" || char === '"' || char === '`') {
      let cursor = index + 1;
      while (cursor < text.length && text[cursor] !== char) cursor += text[cursor] === '\\' ? 2 : 1;
      blank(index + 1, cursor);
      index = cursor + 1;
    } else {
      index += 1;
    }
  }

  return { masked: masked.join(''), docComments };
};
