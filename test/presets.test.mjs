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
const WIDTH_DEFAULT_PART = /^body\.composure-width-(editorial|technical|portfolio)-(standard|wide|full)$/;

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

// The vault-wide default (a setting) may only change what an unclassed
// note inherits: a default class sits on body alone, never in a selector
// that reaches a note wrapper, so a wrapper's explicit class always wins.
// Each default shares its block with the explicit class of the same preset.
test('a vault default class only sets inherited values on body, in its own preset block', () => {
  for (const { selector } of rules(build())) {
    for (const part of parts(selector)) {
      if (part.includes('composure-width-')) assert.match(part, WIDTH_DEFAULT_PART, `default width class beyond body: ${part}`);
      if (part.includes('composure-default-')) assert.match(part, DEFAULT_PART, `default class beyond body: ${part}`);
    }
  }
  for (const { selector } of presetRules) {
    const explicit = PRESETS.filter((p) => wrapperParts(selector).some((w) => w.includes(`.composure-${p}`)));
    const defaults = parts(selector).filter((p) => DEFAULT_PART.test(p)).map((p) => p.match(DEFAULT_PART)[1]);
    assert.deepEqual(defaults, explicit, `default and explicit class differ: ${selector}`);
  }
  assert.ok(parts(presetRules[0].selector).includes('body'), 'Editorial is the default without a setting');
});

// Heading treatments (settings) apply to every presentation, so they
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

// Widths (COM-21, COM-88): one class block per width in priority order
// Standard < Wider < Full, after the presentations, the class only inside
// :where() on wrappers that skip nested notes, the same tokens in every
// block. A note without a width class takes its presentation's default:
// every presentation sets the width from its own token, which body sets
// (Technical Wider, the others Standard) and a setting class redefines on
// body alone, one class per presentation and width.
const value = (body, token) => body.match(new RegExp(`${token}\\s*:\\s*([^;]+);`))?.[1].trim();
const WIDTHS = ['standard', 'wide', 'full'];
const DEFAULT_WIDTHS = { editorial: 'standard', technical: 'wide', portfolio: 'standard' };
const widthRules = rules(presetCss).filter((r) => /\.composure-(standard|wide|full)\b/.test(r.selector));

test('each width is one block, in priority order Standard < Wider < Full, after the presentations', () => {
  const order = widthRules.map((r) => WIDTHS.find((w) => r.selector.includes(`.composure-${w})`)));
  assert.deepEqual(order, WIDTHS);
  const at = (rule) => presetCss.indexOf(rule.selector);
  assert.ok(at(widthRules[0]) > at(presetRules.at(-1)), 'width classes come after the presentations');
});

test('width classes reach note wrappers only, inside :where(), skipping embeds', () => {
  for (const { selector } of widthRules) {
    assert.deepEqual(wrapperParts(selector), parts(selector), `width class rule also selects body: ${selector}`);
    assert.equal(parts(selector).length, 1, selector);
    const outsideWhere = selector.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, '');
    assert.doesNotMatch(outsideWhere, /\.composure-/, `class outside :where(): ${selector}`);
    assert.match(selector, /:not\(:where\(\.markdown-preview-view \*, \.markdown-source-view \*\)\)$/);
  }
});

test('every width class sets the same tokens, from the width values', () => {
  for (const [i, { body }] of widthRules.entries()) {
    assert.deepEqual(tokens(body), ['--composure-note-width', '--composure-width-scaled']);
    assert.equal(value(body, '--composure-note-width'), `var(--composure-width-${WIDTHS[i]})`);
    assert.equal(value(body, '--composure-width-scaled'), WIDTHS[i] === 'full' ? '0' : '1');
  }
});

test('every presentation sets its width from its own default token', () => {
  for (const { selector, body } of presetRules) {
    const p = PRESETS.find((name) => selector.includes(`.composure-${name})`));
    assert.equal(value(body, '--composure-note-width'), `var(--composure-${p}-width)`);
    assert.equal(value(body, '--composure-width-scaled'), `var(--composure-${p}-width-scaled)`);
  }
});

test('each presentation has a default width class for every width; plain body has the shipped default', () => {
  const defaults = rules(presetCss).filter((r) => /body\.composure-width-/.test(r.selector));
  for (const p of PRESETS) {
    for (const w of WIDTHS) {
      const rule = defaults.find((r) => parts(r.selector).includes(`body.composure-width-${p}-${w}`));
      assert.ok(rule, `no class for ${p} ${w}`);
      assert.deepEqual(tokens(rule.body), [`--composure-${p}-width`, `--composure-${p}-width-scaled`].sort());
      assert.equal(value(rule.body, `--composure-${p}-width`), `var(--composure-width-${w})`);
      assert.equal(value(rule.body, `--composure-${p}-width-scaled`), w === 'full' ? '0' : '1');
      assert.equal(parts(rule.selector).includes('body'), w === DEFAULT_WIDTHS[p], `plain body and ${p} ${w}`);
      assert.ok(parts(rule.selector).every((part) => /^body(\.composure-width-[\w-]+)?$/.test(part)), `beyond body: ${rule.selector}`);
    }
  }
});

// Ruled title (COM-86): the page title draws the H1 rule where the heading
// has one, and Editorial's 1px strong rule where it has none (Portfolio,
// and the Plain, Shaded band and Left border treatments), so the setting
// always shows a rule. Every block that sets the H1 rule sets the title's.
const FALLBACK = { rule: '1px solid var(--composure-rule-strong)', gap: '0.28em' };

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
