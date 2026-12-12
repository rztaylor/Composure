// Palette parsing and WCAG contrast arithmetic, shared by
// test/contrast.test.mjs (which enforces the thresholds) and
// scripts/contrast-report.mjs (which prints the measured ratios for the
// acceptance evidence). Tokens are read from the source partials, so both
// always follow the shipped values.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const readSource = (name) => readFileSync(join(root, 'src', name), 'utf8');

function modeBlock(css, mode) {
  const block = css.match(new RegExp(`\\.theme-${mode}\\s*\\{([^}]*)\\}`));
  if (!block) throw new Error(`No .theme-${mode} block`);
  return block[1];
}

// The six-digit hex --composure-* tokens of one mode's block.
export function readPalette(css, mode) {
  const tokens = {};
  for (const [, name, hex] of modeBlock(css, mode).matchAll(/--composure-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    tokens[name] = hex;
  }
  return tokens;
}

// A percentage token of one mode's block, as a fraction.
export function readPercent(css, mode, name) {
  const m = modeBlock(css, mode).match(new RegExp(`--composure-${name}:\\s*(\\d+(?:\\.\\d+)?)%\\s*;`));
  if (!m) throw new Error(`No --composure-${name} in .theme-${mode}`);
  return Number(m[1]) / 100;
}

// One of Obsidian's --color-base-NN greys as redefined in 80-chrome.css.
export function readBase(css, mode, step) {
  const m = modeBlock(css, mode).match(new RegExp(`--color-base-${step}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`No --color-base-${step} in .theme-${mode}`);
  return m[1];
}

// The default accent (--accent-h/s/l) as hex; a user's accent replaces it at run time.
export function readAccent(css, mode) {
  const block = modeBlock(css, mode);
  const get = (n) => Number(block.match(new RegExp(`--accent-${n}:\\s*([\\d.]+)%?\\s*;`))[1]);
  const [h, s, l] = [get('h'), get('s') / 100, get('l') / 100];
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return '#' + [0, 8, 4].map((n) => Math.round(f(n) * 255).toString(16).padStart(2, '0')).join('');
}

// color-mix(in srgb, a p, b): channel-wise on the encoded sRGB values.
export function mix(a, b, p) {
  return '#' + [1, 3, 5]
    .map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * p + parseInt(b.slice(i, i + 2), 16) * (1 - p)))
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('');
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
