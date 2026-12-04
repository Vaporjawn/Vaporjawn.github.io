import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Finds the project root by walking up from a script's own location until a folder containing
 * `package.json` is found. Scripts used to count `..` segments from their own path, which silently
 * broke whenever a script moved into a deeper folder; looking for the marker file does not care
 * where the script lives. `scriptUrl` is the script's `import.meta.url`.
 */
export const findProjectRoot = (scriptUrl) => {
  let directory = path.dirname(fileURLToPath(scriptUrl));
  while (!existsSync(path.join(directory, 'package.json'))) {
    const parent = path.dirname(directory);
    if (parent === directory) throw new Error(`No package.json found above ${fileURLToPath(scriptUrl)}`);
    directory = parent;
  }
  return directory;
};
