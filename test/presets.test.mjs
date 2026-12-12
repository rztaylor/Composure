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
const presetRules = rules(presetCss).filter((r) => /composure-(editorial|technical|portfolio)/.test(r.selector));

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

test('preset selectors carry the class only inside :where(), so source order decides', () => {
  for (const { selector } of presetRules) {
    const outsideWhere = selector.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, '');
    assert.doesNotMatch(outsideWhere, /\.composure-/, `class outside :where(): ${selector}`);
  }
});

test('every preset sets the same complete set of tokens', () => {
  const [first, ...rest] = presetRules.map((r) => tokens(r.body));
  assert.ok(first.length > 5, 'presets set tokens');
  for (const set of rest) {
    const common = set.filter((t) => t !== '--composure-canvas-width');
    assert.deepEqual(common, first, 'presets differ in which tokens they set');
  }
});

test('preset tokens on the wrapper skip nested (embedded) note wrappers', () => {
  for (const { selector } of presetRules) {
    const wrapperPart = selector.split(/,\s*(?![^(]*\))/).find((p) => p.includes('.composure-'));
    assert.match(wrapperPart, /:not\(:where\(\.markdown-preview-view \*, \.markdown-source-view \*\)\)/);
  }
});
