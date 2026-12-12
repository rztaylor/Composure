#!/usr/bin/env node
// Copies the built theme into the local test vault so Obsidian can load it.
// Only ever writes inside composure-test-vault/.obsidian/themes/Composure/.

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dest = join(root, 'composure-test-vault', '.obsidian', 'themes', 'Composure');

mkdirSync(dest, { recursive: true });
for (const name of ['theme.css', 'manifest.json']) {
  copyFileSync(join(root, name), join(dest, name));
}
console.log(`Installed Composure into ${dest}`);
