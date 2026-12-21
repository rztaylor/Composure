// Background contrast (COM-66): the options in src/22-surfaces.css are
// written with var() and color-mix(), so the palette tests cannot read them.
// This recomputes each option's surfaces for every palette and mode and
// applies the same minimums as test/contrast.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readSource, readPalette, readAccent, readPercent, paletteSources, PALETTES, mix, contrast } from '../scripts/contrast.mjs';
import { stripComments } from './css.mjs';

const css = readSource('22-surfaces.css');
const block = css.slice(css.indexOf('body.composure-chrome-dark-black.theme-dark {'));
const pct = (name) => {
  const m = block.match(new RegExp(`--composure-${name}: color-mix\\(in srgb, var\\(--composure-ink\\) (\\d+)%, #000000\\)`));
  assert.ok(m, `true black: --composure-${name} is not ink mixed into black`);
  return Number(m[1]) / 100;
};
const TINT = Number(block.match(/--composure-callout-tint: (\d+)%/)[1]) / 100;
const HUES = ['blue', 'teal', 'green', 'ochre', 'orange', 'red', 'purple'].map((h) => `callout-${h}`);
const SYNTAX = ['keyword', 'string', 'function', 'value', 'property', 'tag'].map((s) => `syntax-${s}`);

function trueBlack(pal) {
  const p = readPalette(paletteSources(pal).tokens, 'dark', pal);
  const ink = p.ink;
  return { ...p, paper: '#000000', chrome: '#000000',
    'section-fill': mix(ink, '#000000', pct('section-fill')),
    'quote-fill': mix(ink, '#000000', pct('quote-fill')),
    'code-fill': mix(ink, '#000000', pct('code-fill')),
    rule: mix(ink, '#000000', pct('rule')) };
}

for (const pal of PALETTES) {
  test(`true black, ${pal}: paper and chrome are pure black`, () => {
    assert.match(block, /--composure-paper: #000000;/);
    assert.match(block, /--composure-chrome: #000000;/);
  });

  test(`true black, ${pal}: text passes AA on every surface`, () => {
    const p = trueBlack(pal);
    const surfaces = { paper: p.paper, 'section fill': p['section-fill'], 'quote fill': p['quote-fill'] };
    for (const t of ['ink', 'muted', 'link', 'link-hover', 'code-ink'])
      for (const [name, bg] of Object.entries(surfaces))
        assert.ok(contrast(p[t], bg) >= 4.5, `${t} on ${name}: ${contrast(p[t], bg).toFixed(2)}`);
    for (const t of ['ink', 'muted', ...SYNTAX])
      assert.ok(contrast(p[t], p['code-fill']) >= 4.5, `${t} on code fill: ${contrast(p[t], p['code-fill']).toFixed(2)}`);
  });

  test(`true black, ${pal}: callouts stay legible and visible`, () => {
    const p = trueBlack(pal);
    for (const h of HUES) {
      const surface = mix(p[h], p.paper, TINT);
      assert.ok(contrast(p[h], surface) >= 4.5, `${h} title on its tint: ${contrast(p[h], surface).toFixed(2)}`);
      for (const t of ['ink', 'muted', 'link', 'code-ink'])
        assert.ok(contrast(p[t], surface) >= 4.5, `${t} on ${h} tint: ${contrast(p[t], surface).toFixed(2)}`);
      assert.ok(contrast(surface, p.paper) >= 1.1, `${h} tint against black: ${contrast(surface, p.paper).toFixed(2)}`);
    }
  });

  test(`true black, ${pal}: fills, code and rules are distinguishable from black`, () => {
    const p = trueBlack(pal);
    assert.ok(contrast(p['section-fill'], p.paper) >= 1.3, `section fill: ${contrast(p['section-fill'], p.paper).toFixed(2)}`);
    assert.ok(contrast(p['quote-fill'], p.paper) >= 1.12, `quote fill: ${contrast(p['quote-fill'], p.paper).toFixed(2)}`);
    assert.ok(contrast(p['code-fill'], p.paper) >= 1.06, `code fill: ${contrast(p['code-fill'], p.paper).toFixed(2)}`);
    assert.ok(contrast(p['section-fill'], p['quote-fill']) >= 1.1, 'section and quote fills differ');
    assert.ok(contrast(p.rule, p.paper) >= 1.8, `rule: ${contrast(p.rule, p.paper).toFixed(2)}`);
  });

  test(`true black, ${pal}: floating surfaces are raised off black and keep text legible`, () => {
    const p = trueBlack(pal);
    const raised = mix(p.ink, '#000000', pct('raised'));
    const line = mix(p.ink, '#000000', pct('raised-line'));
    assert.ok(contrast(raised, p.paper) >= 1.1, `raised against black: ${contrast(raised, p.paper).toFixed(2)}`);
    assert.ok(contrast(p['section-fill'], raised) >= 1.1, 'settings groups differ from the raised surface');
    assert.ok(contrast(line, raised) > contrast(p.rule, p.paper) - 0.5 && contrast(line, raised) >= 1.8, `edge on raised: ${contrast(line, raised).toFixed(2)}`);
    for (const t of ['ink', 'muted', 'link', 'link-hover', 'code-ink'])
      assert.ok(contrast(p[t], raised) >= 4.5, `${t} on raised: ${contrast(p[t], raised).toFixed(2)}`);
    for (const t of ['focus', 'control-border'])
      assert.ok(contrast(p[t], raised) >= 3, `${t} on raised: ${contrast(p[t], raised).toFixed(2)}`);
    for (const v of ['menu', 'modal', 'prompt', 'suggestion', 'mobile-sidebar'])
      assert.match(block, new RegExp(`--${v}-background: var\\(--composure-raised\\);`), `${v} is not raised`);
  });

  test(`true black, ${pal}: focus, control borders and selection`, () => {
    const p = trueBlack(pal);
    for (const t of ['focus', 'control-border'])
      for (const bg of [p.paper, p['quote-fill'], p['section-fill']])
        assert.ok(contrast(p[t], bg) >= 3, `${t}: ${contrast(p[t], bg).toFixed(2)}`);
    const src = paletteSources(pal).tokens;
    const sel = mix(readAccent(src, 'dark', pal), p.paper, readPercent(src, 'dark', 'selection-tint', pal));
    assert.ok(contrast(p.ink, sel) >= 4.5, `ink on selection: ${contrast(p.ink, sel).toFixed(2)}`);
  });

  for (const mode of ['light', 'dark']) {
    test(`low contrast, ${pal} ${mode}: the panel hairline is firmer than the rule`, () => {
      const p = readPalette(paletteSources(pal).tokens, mode, pal);
      const line = mix(p.rule, p.muted, 0.6);
      assert.ok(contrast(line, p.paper) > contrast(p.rule, p.paper), 'hairline is not firmer than the rule');
      assert.ok(contrast(line, p.paper) >= 1.5, `hairline on paper: ${contrast(line, p.paper).toFixed(2)}`);
    });
  }

  test(`raised, ${pal} light: panel text and controls pass on the section fill`, () => {
    const p = readPalette(paletteSources(pal).tokens, 'light', pal);
    const chrome = p['section-fill'];
    assert.ok(contrast(p.muted, chrome) >= 4.5 && contrast(p.ink, chrome) >= 4.5);
    assert.ok(contrast(p.focus, chrome) >= 3 && contrast(p['control-border'], chrome) >= 3);
    assert.ok(contrast(chrome, p.paper) >= 1.12, `panels against paper: ${contrast(chrome, p.paper).toFixed(2)}`);
  });
}

test('the options set only custom properties, and Low and Raised leave text colours alone', () => {
  const body = stripComments(css);
  for (const decl of body.matchAll(/^\s+([a-z-]+):/gm)) assert.ok(decl[1].startsWith('--'), `ordinary property ${decl[1]}`);
  assert.ok(!/--composure-(ink|muted|link|code-ink)\s*:/.test(body), 'a text colour is set');
});
