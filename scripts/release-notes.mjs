// Prints the release notes for a version: its section of CHANGELOG.md.
//
//   node scripts/release-notes.mjs 1.0.0
//
// A pre-release (1.0.0-rc.1) has no section of its own, so its notes are the
// Unreleased section. A stable version without a section is an error.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isPrerelease, isVersion } from './version.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// The body of the `## [name]` section, without its heading, or null.
export function section(changelog, name) {
  const lines = changelog.replace(/\r\n/g, '\n').split('\n');
  const start = lines.findIndex((line) => line.startsWith(`## [${name}]`));
  if (start === -1) return null;
  let end = lines.findIndex((line, i) => i > start && /^## /.test(line));
  if (end === -1) end = lines.length;
  // Link reference definitions at the foot of the file are not notes.
  const body = lines.slice(start + 1, end).filter((line) => !/^\[[^\]]+\]:\s/.test(line));
  return body.join('\n').trim();
}

export function releaseNotes(changelog, version) {
  if (!isVersion(version)) throw new Error(`"${version}" is not x.y.z or x.y.z-pre`);
  let notes = section(changelog, version);
  if (notes === null && isPrerelease(version)) notes = section(changelog, 'Unreleased');
  if (notes === null) throw new Error(`CHANGELOG.md has no section for ${version}`);
  if (notes === '') throw new Error(`the changelog section for ${version} is empty`);
  return notes;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    console.log(releaseNotes(readFileSync(join(root, 'CHANGELOG.md'), 'utf8'), process.argv[2] ?? ''));
  } catch (error) {
    console.error(`release-notes: ${error.message}`);
    process.exit(1);
  }
}
