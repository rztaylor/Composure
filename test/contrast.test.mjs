// WCAG AA text contrast for the palette, read from the source partial so the
// check always follows the shipped tokens. Every text colour must reach
// 4.5:1 against the paper and against each fill it can sit on.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(join(root, 'src', '20-palette.css'), 'utf8');

const TEXT = ['ink', 'muted', 'link', 'link-hover', 'code-ink'];
const SURFACES = ['paper', 'section-fill', 'quote-fill'];
const AA = 4.5;

function readPalette(css, mode) {
  const block = css.match(new RegExp(`\\.theme-${mode}\\s*\\{([^}]*)\\}`));
  if (!block) throw new Error(`No .theme-${mode} block in the palette partial`);
  const tokens = {};
  for (const [, name, hex] of block[1].matchAll(/--composure-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    tokens[name] = hex;
  }
  return tokens;
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test('the contrast formula matches known WCAG values', () => {
  assert.equal(contrast('#000000', '#FFFFFF').toFixed(1), '21.0');
  assert.equal(contrast('#767676', '#FFFFFF').toFixed(2), '4.54');
});

for (const mode of ['light', 'dark']) {
  const palette = readPalette(source, mode);

  test(`${mode} palette defines every text and surface token`, () => {
    for (const name of [...TEXT, ...SURFACES]) {
      assert.ok(palette[name], `--composure-${name} missing from .theme-${mode}`);
    }
  });

  for (const text of TEXT) {
    for (const surface of SURFACES) {
      test(`${mode}: ${text} on ${surface} reaches ${AA}:1`, () => {
        const ratio = contrast(palette[text], palette[surface]);
        assert.ok(
          ratio >= AA,
          `${text} ${palette[text]} on ${surface} ${palette[surface]} is ${ratio.toFixed(2)}:1`,
        );
      });
    }
  }
}
