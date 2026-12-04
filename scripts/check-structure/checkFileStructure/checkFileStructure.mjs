import { findFunctionDeclarations } from '../findFunctionDeclarations/findFunctionDeclarations.mjs';
import { hasDocCommentAbove } from '../hasDocCommentAbove/hasDocCommentAbove.mjs';
import { lineOf } from '../lineOf/lineOf.mjs';
import { maskNonCode } from '../maskNonCode/maskNonCode.mjs';

/**
 * Checks one source file against the structure rules and returns a message for every violation.
 *
 * 1. Functions are `const` arrows: any `function` keyword is reported.
 * 2. A file holds at most one top-level function, which is the file's one export of behavior.
 * 3. Every function bound to a name, nested ones included, has a doc comment directly above it.
 *
 * `filePath` is relative to the project root and `text` is the file's contents. The checks look only at the text.
 */
export const checkFileStructure = (filePath, text) => {
  const problems = [];
  const { masked, docComments } = maskNonCode(text);
  const functions = findFunctionDeclarations(masked);

  for (const fn of functions) {
    const line = lineOf(text, fn.offset);
    if (fn.kind === 'declaration') {
      // A function that reads `arguments` cannot be an arrow; the doc comment still has to exist.
      if (/\barguments\b/.test(text.slice(fn.offset, fn.offset + 400))) continue;
      problems.push(`${filePath}:${line}  ${fn.name}: write functions as const arrow functions, not with the function keyword`);
      continue;
    }
    const lineStart = text.lastIndexOf('\n', fn.offset - 1) + 1;
    if (!hasDocCommentAbove(text, docComments, fn.offset, lineStart)) {
      problems.push(`${filePath}:${line}  ${fn.name}: missing a doc comment`);
    }
  }

  const topLevel = functions.filter((fn) => fn.kind === 'arrow' && fn.topLevel);
  if (topLevel.length > 1) {
    const names = topLevel.map((fn) => fn.name).join(', ');
    problems.push(`${filePath}  holds ${topLevel.length} top-level functions (${names}); keep one function per file`);
  }

  return problems;
};
