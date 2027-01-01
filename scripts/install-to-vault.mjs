#!/usr/bin/env node
// Copies the built theme into the local test vault so Obsidian can load it.
// Only ever writes inside composure-test-vault/.obsidian/themes/Composure/, in this
// checkout or, with COMPOSURE_VAULT (as the companion plugin has it), in the one named.

import { copyFileSync, mkdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const vault = process.env.COMPOSURE_VAULT || join(root, 'composure-test-vault');
if (basename(vault) !== 'composure-test-vault') throw new Error(`${vault} is not a composure-test-vault folder`);
const dest = join(vault, '.obsidian', 'themes', 'Composure');

mkdirSync(dest, { recursive: true });
for (const name of ['theme.css', 'manifest.json']) {
  copyFileSync(join(root, name), join(dest, name));
}
console.log(`Installed Composure into ${dest}`);
