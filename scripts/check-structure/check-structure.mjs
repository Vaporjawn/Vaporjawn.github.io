#!/usr/bin/env node
// Enforces the repository's structure rules: functions are const arrows, every named function has a
// doc comment, a file holds one top-level function, and every file lives in a folder carrying its own
// name. This replaces the older TSDoc-only check. It is a text scanner rather than a parser because
// this repo runs TypeScript 7, whose package no longer exposes the classic compiler API (see
// CONTRIBUTING.md). Run via `npm run check:structure`.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { findProjectRoot } from './findProjectRoot/findProjectRoot.mjs';
import { checkFileStructure } from './checkFileStructure/checkFileStructure.mjs';
import { listSourceFiles } from './listSourceFiles/listSourceFiles.mjs';

const projectRoot = findProjectRoot(import.meta.url);
const files = listSourceFiles(projectRoot);
const problems = files.flatMap((file) => checkFileStructure(file, readFileSync(path.join(projectRoot, file), 'utf8')));

if (problems.length > 0) {
  console.error(`\n[check-structure] ${problems.length} problem(s):\n`);
  for (const problem of problems) console.error(`  ${problem}`);
  console.error('\nSee CONTRIBUTING.md for the structure rules.\n');
  process.exit(1);
}

console.log(`[check-structure] OK: ${files.length} files follow the structure rules.`);
