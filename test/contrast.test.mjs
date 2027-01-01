// WCAG AA text contrast for the palette, read from the source partial so the
// check always follows the shipped tokens. Every text colour must reach
// 4.5:1 against the paper and against each fill it can sit on.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readSource, readPalette, readPercent, readBase, readAccent, readMarkFills, paletteSources, PALETTES, MODES, mix, contrast } from '../scripts/contrast.mjs';
import { stripComments, builtCss } from './css.mjs';

// Every palette (COM-61) in both modes goes through every check below. Slate
// is the default and reads from the theme's own partials; the others from
// 21-palettes.css.
const VARIANTS = PALETTES.flatMap((pal) => MODES.map((mode) => ({ pal, mode, ...paletteSources(pal) })));

// `text` is the running text of a note, a step quieter than the ink of headings
// and the interface; `strong` and `emphasis` are its bold and italic (COM-130).
const TEXT = ['ink', 'text', 'strong', 'emphasis', 'muted', 'link', 'link-hover', 'code-ink'];
const SURFACES = ['paper', 'section-fill', 'quote-fill'];
const AA = 4.5;

// Code blocks have their own surface (COM-26). Syntax colours appear only
// there; code text is the ink, and comments, punctuation and operators use
// the muted ink, so those are checked on it too. Inline code keeps the quote
// fill (covered above with the code ink).
const SYNTAX = ['keyword', 'string', 'function', 'value', 'property', 'tag'].map((n) => `syntax-${n}`);
const CODE_SURFACE = 'code-fill';
const CODE_TEXT = ['ink', 'muted', ...SYNTAX];
const codeSource = readSource('63-code.css');

// Callouts: each hue is the title, icon and rule colour of its callout, and
// the surface is that hue mixed into the paper at --composure-callout-tint
// (color-mix in srgb, 66-callouts.css). Title text and body text must reach
// AA on that surface.
const CALLOUT_HUES = ['blue', 'teal', 'green', 'ochre', 'orange', 'red', 'purple'];
const CALLOUT_BODY_TEXT = ['ink', 'text', 'strong', 'emphasis', 'muted', 'link', 'code-ink'];
const calloutSource = readSource('66-callouts.css');

test('the contrast formula matches known WCAG values', () => {
  assert.equal(contrast('#000000', '#FFFFFF').toFixed(1), '21.0');
  assert.equal(contrast('#767676', '#FFFFFF').toFixed(2), '4.54');
});

for (const { pal, mode, tokens: source, ramp, marks } of VARIANTS) {
  const palette = readPalette(source, mode, pal);
  const label = `${pal} ${mode}`;

  test(`${label} palette defines every text and surface token`, () => {
    for (const name of [...TEXT, ...SURFACES, ...SYNTAX, CODE_SURFACE]) {
      assert.ok(palette[name], `--composure-${name} missing from the ${label} palette`);
    }
  });

  for (const text of TEXT) {
    for (const surface of SURFACES) {
      test(`${label}: ${text} on ${surface} reaches ${AA}:1`, () => {
        const ratio = contrast(palette[text], palette[surface]);
        assert.ok(
          ratio >= AA,
          `${text} ${palette[text]} on ${surface} ${palette[surface]} is ${ratio.toFixed(2)}:1`,
        );
      });
    }
  }

  for (const token of CODE_TEXT) {
    test(`${label}: ${token} on the code surface reaches ${AA}:1`, () => {
      const ratio = contrast(palette[token], palette[CODE_SURFACE]);
      assert.ok(
        ratio >= AA,
        `${token} ${palette[token]} on ${CODE_SURFACE} ${palette[CODE_SURFACE]} is ${ratio.toFixed(2)}:1`,
      );
    });
  }
}

for (const { pal, mode, tokens: source, ramp, marks } of VARIANTS) {
  const palette = readPalette(source, mode, pal);
  const label = `${pal} ${mode}`;
  const tint = readPercent(source, mode, 'callout-tint', pal);
  // The quote callout uses the muted ink as its hue.
  const hues = [...CALLOUT_HUES.map((h) => [h, palette[`callout-${h}`]]), ['quote (muted)', palette.muted]];

  for (const [name, hue] of hues) {
    test(`${label}: callout ${name} is defined and its title reaches ${AA}:1 on its surface`, () => {
      assert.ok(hue, `--composure-callout-${name} missing from the ${label} palette`);
      const surface = mix(hue, palette.paper, tint);
      const ratio = contrast(hue, surface);
      assert.ok(ratio >= AA, `callout ${name} ${hue} on ${surface} is ${ratio.toFixed(2)}:1`);
    });

    // Bare layout (66-callouts.css): no tint, so the title, icon and
    // rule sit on the paper. The title is text (AA); icon and rule need 3:1.
    test(`${label}: bare callout ${name} title reaches ${AA}:1 on the paper`, () => {
      const ratio = contrast(hue, palette.paper);
      assert.ok(ratio >= AA, `callout ${name} ${hue} on paper ${palette.paper} is ${ratio.toFixed(2)}:1`);
    });

    for (const text of CALLOUT_BODY_TEXT) {
      test(`${label}: ${text} on the ${name} callout surface reaches ${AA}:1`, () => {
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

test('inline code keeps the quote fill its code ink is checked against', () => {
  assert.match(codeSource, /span\.cm-inline-code \{\s*color: var\(--composure-code-ink\);\s*background-color: var\(--composure-quote-fill\);/);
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
const chromeSource = readSource('80-chrome.css');
const UI_SURFACES = ['paper', 'chrome', 'quote-fill', 'section-fill'];

test('chrome maps focus rings, control outlines and selection onto the tested tokens', () => {
  assert.match(chromeSource, /--background-modifier-border-focus:\s*var\(--composure-focus\)/);
  assert.match(chromeSource, /--input-shadow:\s*inset 0 0 0 1px var\(--composure-control-border\)/);
  assert.match(chromeSource, /--background-modifier-border-hover:\s*var\(--composure-control-border\)/);
  assert.match(chromeSource, /--text-selection:\s*color-mix\(in srgb, var\(--interactive-accent\) var\(--composure-selection-tint\), transparent\)/);
  assert.match(chromeSource, /--background-modifier-form-field:\s*var\(--color-base-00\)/);
});

for (const { pal, mode, tokens: source, ramp, marks } of VARIANTS) {
  const palette = readPalette(source, mode, pal);
  const label = `${pal} ${mode}`;
  const field = readBase(ramp, mode, '00', pal);

  for (const token of ['focus', 'control-border']) {
    for (const surface of [...UI_SURFACES, 'form field']) {
      test(`${label}: ${token} on ${surface} reaches ${NON_TEXT}:1`, () => {
        assert.ok(palette[token], `--composure-${token} missing from the ${label} palette`);
        const bg = surface === 'form field' ? field : palette[surface];
        const ratio = contrast(palette[token], bg);
        assert.ok(ratio >= NON_TEXT, `${token} ${palette[token]} on ${surface} ${bg} is ${ratio.toFixed(2)}:1`);
      });
    }
  }

  // The default accent; a user's own accent replaces it at run time.
  const selectionTint = readPercent(source, mode, 'selection-tint', pal);
  const selection = mix(readAccent(source, mode, pal), palette.paper, selectionTint);
  for (const [text, min] of [['ink', AA], ['text', AA], ['strong', AA], ['emphasis', AA], ['muted', NON_TEXT], ['link', NON_TEXT]]) {
    test(`${label}: ${text} on the default text selection reaches ${min}:1`, () => {
      const ratio = contrast(palette[text], selection);
      assert.ok(ratio >= min, `${text} ${palette[text]} on selection ${selection} is ${ratio.toFixed(2)}:1`);
    });
  }

  test(`${label}: tooltip text (paper on ink) reaches ${AA}:1`, () => {
    assert.ok(contrast(palette.paper, palette.ink) >= AA);
  });
}

// Monochrome callouts (a setting) use the muted ink for every type, the
// hue already checked above as the quote callout.
const css = builtCss();
const MONOCHROME = /(body\.composure-callouts-monochrome[^{]*?)\s*\{([^}]*)\}/;

test('monochrome callouts set every hue to the muted ink', () => {
  const block = css.match(MONOCHROME);
  assert.ok(block, 'monochrome block in 66-callouts.css');
  for (const hue of CALLOUT_HUES) {
    assert.match(block[2], new RegExp(`--composure-callout-${hue}:\\s*var\\(--composure-muted\\);`));
  }
});

// Both the setting and the palettes declare the hues on body, so the
// setting must be at least as specific as every palette block and come
// after it (COM-87). :is() counts as its most specific argument.
test('no palette block overrides the monochrome callout hues', () => {
  const classes = (selector) => (selector.replace(/:is\(([^)]*)\)/g, (_, list) => list.split(',')[0]).match(/\.[\w-]+/g) ?? []).length;
  const monochrome = css.match(MONOCHROME);
  const palettes = [...css.matchAll(/(body\.composure-palette-[^{]*?)\s*\{([^}]*)\}/g)].filter((m) => m[2].includes('--composure-callout-'));
  assert.equal(palettes.length, (PALETTES.length - 1) * MODES.length, 'every palette block but Slate');
  for (const p of palettes) {
    assert.ok(classes(monochrome[1]) >= classes(p[1]), `${monochrome[1]} is as specific as ${p[1]}`);
    assert.ok(monochrome.index > p.index, `${monochrome[1]} comes after ${p[1]}`);
  }
});

// The report printed for the acceptance evidence uses the same tokens and
// finds no failure.
test('the contrast report covers both modes and reports no failure', async () => {
  const { report } = await import('../scripts/contrast-report.mjs');
  const text = report();
  assert.match(text, /#### Light mode/);
  assert.match(text, /#### Dark mode/);
  assert.doesNotMatch(text, /\*\*fail\*\*/);
});

// Featured-quote marks (60-quotes.css) are SVG images, which cannot read custom
// properties, so their two tones are written in as hex: the muted ink mixed
// 65% into the paper, over a shadow in the rule colour. Keep them in step.
for (const { pal, mode, tokens: source, marks } of VARIANTS) {
  const label = `${pal} ${mode}`;
  test(`${label}: featured-quote marks use the palette's muted ink and rule`, () => {
    const palette = readPalette(source, mode, pal);
    const fills = readMarkFills(marks, mode, pal);
    assert.ok(fills.length >= 4, 'two fills in each of the two marks');
    const expectedMark = mix(palette.muted, palette.paper, 0.65).toUpperCase();
    const near = (a, b) => [1, 3, 5].every((i) => Math.abs(parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)) <= 2);
    for (const f of new Set(fills)) {
      assert.ok(f === palette.rule.toUpperCase() || near(f, expectedMark), `${f} is neither the rule ${palette.rule} nor the softened muted ink ${expectedMark}`);
    }
  });
}

// A palette changes colours only (COM-61): every block in 21-palettes.css
// declares exactly the names Slate declares across its three partials, and
// nothing else, so no palette can drift in what it covers or touch layout.
const names = (block) => [...block.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]).sort();
const blockOf = (css, selector) => css.match(new RegExp(`(?:^|\\n)${selector}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
for (const mode of MODES) {
  const slate = paletteSources('slate');
  const slateNames = [slate.tokens, slate.ramp, slate.marks].flatMap((css) => names(blockOf(css, `\\.theme-${mode}`))).sort();
  for (const pal of PALETTES.filter((n) => n !== 'slate')) {
    test(`${pal} ${mode} declares exactly Slate's colour names and only colours`, () => {
      const block = blockOf(readSource('21-palettes.css'), `body\\.composure-palette-${mode}-${pal}\\.theme-${mode}`);
      assert.deepEqual(names(block), slateNames);
      for (const [, prop] of stripComments(block).matchAll(/(?:^|;)\s*([\w-]+)\s*:/g)) {
        assert.ok(prop.startsWith('--'), `${prop} is not a custom property`);
      }
    });
  }
}

// Unresolved links (COM-45): the dotted underline is the palette's red, a
// non-text cue, so it needs 3:1 against every surface a link can sit on.
const linksSource = readSource('64-links.css');

test('unresolved links underline in the palette red', () => {
  assert.match(linksSource, /--link-unresolved-decoration-color:\s*var\(--composure-callout-red\);/);
});

for (const { pal, mode, tokens: source, ramp, marks } of VARIANTS) {
  const palette = readPalette(source, mode, pal);
  const label = `${pal} ${mode}`;
  for (const surface of SURFACES) {
    test(`${label}: the unresolved-link underline on ${surface} reaches 3:1`, () => {
      const ratio = contrast(palette['callout-red'], palette[surface]);
      assert.ok(ratio >= 3, `callout-red ${palette['callout-red']} on ${surface} ${palette[surface]} is ${ratio.toFixed(2)}:1`);
    });
  }
}
