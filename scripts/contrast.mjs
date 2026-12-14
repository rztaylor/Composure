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

// The palettes the theme offers. Slate is the default: its tokens are in
// 20-palette.css, its neutral ramp in 80-chrome.css and its featured-quote
// marks in 60-quotes.css, each in a plain `.theme-<mode>` block. Every other
// palette is one block per mode in 21-palettes.css that holds all three.
export const PALETTES = ['slate', 'graphite', 'flexoki'];
export const MODES = ['light', 'dark'];

function modeBlock(css, mode, palette = 'slate') {
  const selector = palette === 'slate'
    ? `\\.theme-${mode}`
    : `body\\.composure-palette-${mode}-${palette}\\.theme-${mode}`;
  const block = css.match(new RegExp(`(?:^|\\n)${selector}\\s*\\{([^}]*)\\}`));
  if (!block) throw new Error(`No block for the ${palette} palette in ${mode} mode`);
  return block[1];
}

// Where a palette's tokens, neutral ramp and featured-quote marks are written.
export function paletteSources(palette) {
  if (palette === 'slate') {
    return { tokens: readSource('20-palette.css'), ramp: readSource('80-chrome.css'), marks: readSource('60-quotes.css') };
  }
  const all = readSource('21-palettes.css');
  return { tokens: all, ramp: all, marks: all };
}

// The six-digit hex --composure-* tokens of one mode's block.
export function readPalette(css, mode, palette = 'slate') {
  const tokens = {};
  for (const [, name, hex] of modeBlock(css, mode, palette).matchAll(/--composure-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    tokens[name] = hex;
  }
  return tokens;
}

// A percentage token of one mode's block, as a fraction.
export function readPercent(css, mode, name, palette = 'slate') {
  const m = modeBlock(css, mode, palette).match(new RegExp(`--composure-${name}:\\s*(\\d+(?:\\.\\d+)?)%\\s*;`));
  if (!m) throw new Error(`No --composure-${name} in the ${palette} palette, ${mode} mode`);
  return Number(m[1]) / 100;
}

// One of Obsidian's --color-base-NN greys as the palette redefines it.
export function readBase(css, mode, step, palette = 'slate') {
  const m = modeBlock(css, mode, palette).match(new RegExp(`--color-base-${step}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`No --color-base-${step} in the ${palette} palette, ${mode} mode`);
  return m[1];
}

// The default accent (--accent-h/s/l) as hex; a user's accent replaces it at run time.
export function readAccent(css, mode, palette = 'slate') {
  const block = modeBlock(css, mode, palette);
  const get = (n) => Number(block.match(new RegExp(`--accent-${n}:\\s*([\\d.]+)%?\\s*;`))[1]);
  const [h, s, l] = [get('h'), get('s') / 100, get('l') / 100];
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return '#' + [0, 8, 4].map((n) => Math.round(f(n) * 255).toString(16).padStart(2, '0')).join('');
}

// The fills written into a palette's featured-quote mark images, upper case.
export function readMarkFills(css, mode, palette = 'slate') {
  return [...modeBlock(css, mode, palette).matchAll(/fill='%23([0-9A-Fa-f]{6})'/g)].map((m) => `#${m[1].toUpperCase()}`);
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
