// Structural checks of the per-note presets. Rendering is checked in
// Obsidian; these guard the contract that the CSS can show without a browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../scripts/build.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PRESETS = ['editorial', 'technical', 'portfolio']; // priority order, lowest first

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const rules = (css) =>
  [...stripComments(css).matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map((m) => ({
    selector: m[1].trim(),
    body: m[2],
  }));
const tokens = (body) => [...body.matchAll(/(--composure-[\w-]+)\s*:/g)].map((m) => m[1]).sort();

const presetCss = readFileSync(join(root, 'src/35-presets.css'), 'utf8');
const presetRules = rules(presetCss).filter((r) => /\.composure-(editorial|technical|portfolio)\b/.test(r.selector));
const parts = (selector) => selector.split(/,\s*(?![^(]*\))/).map((p) => p.trim());
const wrapperParts = (selector) => parts(selector).filter((p) => !/^body\b/.test(p));
const DEFAULT_PART = /^body\.composure-default-(editorial|technical|portfolio)$/;
const WIDTH_DEFAULT_PART = /^body\.composure-default-width-(standard|wide|full)$/;

test('theme.css names all three preset classes', () => {
  const css = build();
  for (const name of PRESETS) assert.match(css, new RegExp(`\\.composure-${name}\\b`));
});

test('no rule puts a preset class on body or html', () => {
  for (const { selector } of rules(build())) {
    for (const part of selector.split(',')) {
      assert.doesNotMatch(
        part,
        /\b(body|html)[.:#\w-]*\.composure-(editorial|technical|portfolio)\b/,
        `preset class on body/html: ${part.trim()}`,
      );
    }
  }
});

test('each preset is one block, in priority order Editorial < Technical < Portfolio', () => {
  const order = presetRules.map((r) => PRESETS.find((p) => r.selector.includes(`.composure-${p}`)));
  assert.deepEqual(order, PRESETS);
});

test('preset wrapper selectors carry the class only inside :where(), so source order decides', () => {
  for (const { selector } of presetRules) {
    for (const part of wrapperParts(selector)) {
      const outsideWhere = part.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, '');
      assert.doesNotMatch(outsideWhere, /\.composure-/, `class outside :where(): ${part}`);
    }
  }
});

test('every preset sets the same complete set of tokens', () => {
  const [first, ...rest] = presetRules.map((r) => tokens(r.body));
  assert.ok(first.length > 5, 'presets set tokens');
  for (const set of rest) assert.deepEqual(set, first, 'presets differ in which tokens they set');
});

test('preset tokens on the wrapper skip nested (embedded) note wrappers', () => {
  for (const { selector } of presetRules) {
    for (const part of wrapperParts(selector)) {
      assert.match(part, /:not\(:where\(\.markdown-preview-view \*, \.markdown-source-view \*\)\)/);
    }
  }
});

// The vault-wide default (Style Settings) may only change what an unclassed
// note inherits: a default class sits on body alone, never in a selector
// that reaches a note wrapper, so a wrapper's explicit class always wins.
// Each default shares its block with the explicit class of the same preset.
test('a vault default class only sets inherited values on body, in its own preset block', () => {
  for (const { selector } of rules(build())) {
    for (const part of parts(selector)) {
      if (part.includes('composure-default-width-')) assert.match(part, WIDTH_DEFAULT_PART, `default width class beyond body: ${part}`);
      else if (part.includes('composure-default-')) assert.match(part, DEFAULT_PART, `default class beyond body: ${part}`);
    }
  }
  for (const { selector } of presetRules) {
    const explicit = PRESETS.filter((p) => wrapperParts(selector).some((w) => w.includes(`.composure-${p}`)));
    const defaults = parts(selector).filter((p) => DEFAULT_PART.test(p)).map((p) => p.match(DEFAULT_PART)[1]);
    assert.deepEqual(defaults, explicit, `default and explicit class differ: ${selector}`);
  }
  assert.ok(parts(presetRules[0].selector).includes('body'), 'Editorial is the default without a setting');
});

// Heading treatments (Style Settings) apply to every presentation, so they
// may reach note wrappers, but only with heading tokens of their own level.
test('heading treatment classes set only their own heading tokens on note wrappers', () => {
  const treatments = rules(build()).filter((r) => /body\.composure-h[1-6]-/.test(r.selector) && tokens(r.body).length > 0);
  assert.ok(treatments.length >= 12, 'treatments for H1-H3');
  for (const { selector, body } of treatments) {
    const level = selector.match(/body\.composure-h([1-6])-/)[1];
    assert.match(selector, /^body\.composure-h[1-3]-[\w-]+ :where\(\.markdown-preview-view, \.markdown-source-view\)$/);
    for (const t of tokens(body)) assert.match(t, new RegExp(`^--composure-h${level}-`), `${selector} sets ${t}`);
  }
});

// Widths (COM-21) follow the presets' contract: one block per width in
// priority order Standard < Wider < Full, the class only inside :where() on
// wrappers that skip nested notes, each default class beside its explicit
// class, Standard on plain body, the same tokens in every block, and no
// presentation sets the width.
const WIDTHS = ['standard', 'wide', 'full'];
const widthRules = rules(presetCss).filter((r) => /\.composure-(standard|wide|full)\b/.test(r.selector));

test('each width is one block, in priority order Standard < Wider < Full', () => {
  const order = widthRules.map((r) => WIDTHS.find((w) => r.selector.includes(`.composure-${w})`)));
  assert.deepEqual(order, WIDTHS);
});

test('width classes reach note wrappers only inside :where(), skipping embeds, beside their default', () => {
  for (const { selector } of widthRules) {
    const wrappers = wrapperParts(selector);
    assert.equal(wrappers.length, 1, selector);
    const outsideWhere = wrappers[0].replace(/:where\((?:[^()]|\([^()]*\))*\)/g, '');
    assert.doesNotMatch(outsideWhere, /\.composure-/, `class outside :where(): ${wrappers[0]}`);
    assert.match(wrappers[0], /:not\(:where\(\.markdown-preview-view \*, \.markdown-source-view \*\)\)$/);
    const width = WIDTHS.find((w) => wrappers[0].includes(`.composure-${w})`));
    assert.ok(parts(selector).includes(`body.composure-default-width-${width}`), `no default class for ${width}`);
  }
  assert.ok(parts(widthRules[0].selector).includes('body'), 'Standard is the default without a setting');
});

test('every width sets the same tokens, and no presentation sets the width', () => {
  const [first, ...rest] = widthRules.map((r) => tokens(r.body));
  assert.deepEqual(first, ['--composure-note-width', '--composure-width-scaled']);
  for (const t of rest) assert.deepEqual(t, first);
  for (const { body } of presetRules) assert.doesNotMatch(body, /--composure-(note|line)-width/);
});

// Ruled title (COM-86): the page title draws the H1 rule where the heading
// has one, and Editorial's 1px strong rule where it has none (Portfolio,
// and the Plain, Shaded band and Left border treatments), so the setting
// always shows a rule. Every block that sets the H1 rule sets the title's.
const FALLBACK = { rule: '1px solid var(--composure-rule-strong)', gap: '0.28em' };
const value = (body, token) => body.match(new RegExp(`${token}\\s*:\\s*([^;]+);`))?.[1].trim();

test('every block that sets the H1 rule gives the title a rule, the H1 rule or the 1px fallback', () => {
  const blocks = rules(build()).filter((r) => value(r.body, '--composure-h1-rule') !== undefined);
  assert.ok(blocks.length >= 7, 'three presets and four H1 treatments');
  for (const { selector, body } of blocks) {
    const h1 = { rule: value(body, '--composure-h1-rule'), gap: value(body, '--composure-h1-rule-gap') };
    const title = { rule: value(body, '--composure-h1-title-rule'), gap: value(body, '--composure-h1-title-rule-gap') };
    assert.deepEqual(title, h1.rule === 'none' ? FALLBACK : h1, `title rule in ${selector}`);
  }
});

test('Ruled title draws the title rule tokens, on screen and in the PDF export', () => {
  const ruled = rules(build()).filter((r) => r.selector.includes('body.composure-title-ruled'));
  assert.equal(ruled.length, 2, 'one rule for the views, one for print');
  for (const { body } of ruled) {
    assert.equal(value(body, 'border-bottom'), 'var(--composure-h1-title-rule)');
    assert.equal(value(body, 'padding-bottom'), 'var(--composure-h1-title-rule-gap)');
  }
});
