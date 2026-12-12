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

// Syntax colours appear only in code blocks, on the code surface. Comments,
// punctuation and operators use the muted ink, covered above.
const SYNTAX = ['keyword', 'string', 'function', 'value', 'property', 'tag'].map((n) => `syntax-${n}`);
const CODE_SURFACE = 'quote-fill';
const codeSource = readFileSync(join(root, 'src', '63-code.css'), 'utf8');

// Callouts: each hue is the title, icon and rule colour of its callout, and
// the surface is that hue mixed into the paper at --composure-callout-tint
// (color-mix in srgb, 66-callouts.css). Title text and body text must reach
// AA on that surface.
const CALLOUT_HUES = ['blue', 'teal', 'green', 'ochre', 'orange', 'red', 'purple'];
const CALLOUT_BODY_TEXT = ['ink', 'muted', 'link', 'code-ink'];
const calloutSource = readFileSync(join(root, 'src', '66-callouts.css'), 'utf8');

function readTint(css, mode) {
  const block = css.match(new RegExp(`\\.theme-${mode}\\s*\\{([^}]*)\\}`));
  const m = block && block[1].match(/--composure-callout-tint:\s*(\d+(?:\.\d+)?)%\s*;/);
  if (!m) throw new Error(`No --composure-callout-tint in .theme-${mode}`);
  return Number(m[1]) / 100;
}

// color-mix(in srgb, a p, b): channel-wise on the encoded sRGB values.
function mix(a, b, p) {
  return '#' + [1, 3, 5]
    .map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * p + parseInt(b.slice(i, i + 2), 16) * (1 - p)))
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('');
}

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
    for (const name of [...TEXT, ...SURFACES, ...SYNTAX]) {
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

  for (const token of SYNTAX) {
    test(`${mode}: ${token} on the code surface reaches ${AA}:1`, () => {
      const ratio = contrast(palette[token], palette[CODE_SURFACE]);
      assert.ok(
        ratio >= AA,
        `${token} ${palette[token]} on ${CODE_SURFACE} ${palette[CODE_SURFACE]} is ${ratio.toFixed(2)}:1`,
      );
    });
  }
}

for (const mode of ['light', 'dark']) {
  const palette = readPalette(source, mode);
  const tint = readTint(source, mode);
  // The quote callout uses the muted ink as its hue.
  const hues = [...CALLOUT_HUES.map((h) => [h, palette[`callout-${h}`]]), ['quote (muted)', palette.muted]];

  for (const [name, hue] of hues) {
    test(`${mode}: callout ${name} is defined and its title reaches ${AA}:1 on its surface`, () => {
      assert.ok(hue, `--composure-callout-${name} missing from .theme-${mode}`);
      const surface = mix(hue, palette.paper, tint);
      const ratio = contrast(hue, surface);
      assert.ok(ratio >= AA, `callout ${name} ${hue} on ${surface} is ${ratio.toFixed(2)}:1`);
    });

    for (const text of CALLOUT_BODY_TEXT) {
      test(`${mode}: ${text} on the ${name} callout surface reaches ${AA}:1`, () => {
        const surface = mix(hue, palette.paper, tint);
        const ratio = contrast(palette[text], surface);
        assert.ok(ratio >= AA, `${text} ${palette[text]} on callout ${name} ${surface} is ${ratio.toFixed(2)}:1`);
      });
    }
  }
}

test('callout surfaces are the hue mixed into the paper at the tested tint', () => {
  assert.match(
    calloutSource,
    /color-mix\(in srgb, var\(--callout-color\) var\(--composure-callout-tint\), var\(--composure-paper\)\)/,
  );
});

test('code blocks sit on the surface the syntax colours are checked against', () => {
  assert.match(codeSource, new RegExp(`--code-background:\\s*var\\(--composure-${CODE_SURFACE}\\)`));
});

// Interface states (80-chrome.css). Non-text indicators need 3:1 against
// every surface they sit on (WCAG 1.4.11): keyboard focus rings and the
// outline of form controls, on the paper, the chrome (sidebars, tab bar,
// status bar), the quote fill (settings rows, code) and the section fill
// (hover and pressed states). The selected-text highlight must keep text
// legible: the ink reaches 4.5:1 on it, muted ink and links at least 3:1
// (selection is a passing state; a stronger tint would fade the selection
// itself, a weaker one makes it hard to see in light mode).
const NON_TEXT = 3;
const chromeSource = readFileSync(join(root, 'src', '80-chrome.css'), 'utf8');
const UI_SURFACES = ['paper', 'chrome', 'quote-fill', 'section-fill'];

function readBase(css, mode, step) {
  const block = css.match(new RegExp(`\\.theme-${mode}\\s*\\{([^}]*)\\}`));
  const m = block && block[1].match(new RegExp(`--color-base-${step}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`No --color-base-${step} in .theme-${mode} of 80-chrome.css`);
  return m[1];
}

function readAccent(css, mode) {
  const block = css.match(new RegExp(`\\.theme-${mode}\\s*\\{([^}]*)\\}`))[1];
  const get = (n) => Number(block.match(new RegExp(`--accent-${n}:\\s*([\\d.]+)%?\\s*;`))[1]);
  const [h, s, l] = [get('h'), get('s') / 100, get('l') / 100];
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return '#' + [0, 8, 4].map((n) => Math.round(f(n) * 255).toString(16).padStart(2, '0')).join('');
}

test('chrome maps focus rings, control outlines and selection onto the tested tokens', () => {
  assert.match(chromeSource, /--background-modifier-border-focus:\s*var\(--composure-focus\)/);
  assert.match(chromeSource, /--input-shadow:\s*inset 0 0 0 1px var\(--composure-control-border\)/);
  assert.match(chromeSource, /--background-modifier-border-hover:\s*var\(--composure-control-border\)/);
  assert.match(chromeSource, /--text-selection:\s*color-mix\(in srgb, var\(--interactive-accent\) var\(--composure-selection-tint\), transparent\)/);
  assert.match(chromeSource, /--background-modifier-form-field:\s*var\(--color-base-00\)/);
});

for (const mode of ['light', 'dark']) {
  const palette = readPalette(source, mode);
  const field = readBase(chromeSource, mode, '00');

  for (const token of ['focus', 'control-border']) {
    for (const surface of [...UI_SURFACES, 'form field']) {
      test(`${mode}: ${token} on ${surface} reaches ${NON_TEXT}:1`, () => {
        assert.ok(palette[token], `--composure-${token} missing from .theme-${mode}`);
        const bg = surface === 'form field' ? field : palette[surface];
        const ratio = contrast(palette[token], bg);
        assert.ok(ratio >= NON_TEXT, `${token} ${palette[token]} on ${surface} ${bg} is ${ratio.toFixed(2)}:1`);
      });
    }
  }

  // The default accent; a user's own accent replaces it at run time.
  const selectionTint = Number(source.match(new RegExp(`\\.theme-${mode}\\s*\\{[^}]*--composure-selection-tint:\\s*(\\d+)%`))[1]) / 100;
  const selection = mix(readAccent(source, mode), palette.paper, selectionTint);
  for (const [text, min] of [['ink', AA], ['muted', NON_TEXT], ['link', NON_TEXT]]) {
    test(`${mode}: ${text} on the default text selection reaches ${min}:1`, () => {
      const ratio = contrast(palette[text], selection);
      assert.ok(ratio >= min, `${text} ${palette[text]} on selection ${selection} is ${ratio.toFixed(2)}:1`);
    });
  }

  test(`${mode}: tooltip text (paper on ink) reaches ${AA}:1`, () => {
    assert.ok(contrast(palette.paper, palette.ink) >= AA);
  });
}

// Monochrome callouts (Style Settings) use the muted ink for every type, the
// hue already checked above as the quote callout.
test('monochrome callouts set every hue to the muted ink', () => {
  const block = calloutSource.match(/body\.composure-callouts-monochrome\s*\{([^}]*)\}/);
  assert.ok(block, 'monochrome block in 66-callouts.css');
  for (const hue of CALLOUT_HUES) {
    assert.match(block[1], new RegExp(`--composure-callout-${hue}:\\s*var\\(--composure-muted\\);`));
  }
});
