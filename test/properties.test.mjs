// Properties as a strip (COM-97, src/67-properties.css). How the strip
// renders and edits is checked in Obsidian; these guard what the CSS can show
// without a browser: which notes get it, and that it never hides a control.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from '../scripts/contrast.mjs';

const css = readFileSync(join(root, 'src/67-properties.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ selector: m[1].trim(), body: m[2] }));
const strip = rules.filter((r) => /composure-properties-(strip|display-strip)/.test(r.selector));
const contract = JSON.parse(readFileSync(join(root, 'settings-contract.json'), 'utf8'));
const settings = contract.sections.flatMap((s) => s.settings);

// The one scope every strip rule starts with: the vault setting on a note
// without the List class, or the Strip class on the note; never a nested
// (embedded) wrapper's own class.
const SCOPE = `:where(
  body.composure-properties-display-strip :is(.markdown-preview-view, .markdown-source-view):not(.composure-properties-list, :where(.markdown-preview-view *, .markdown-source-view *)),
  :is(.markdown-preview-view, .markdown-source-view).composure-properties-strip:not(:where(.markdown-preview-view *, .markdown-source-view *))
)`;

test('the setting is a choice of List (default, no class) or Strip', () => {
  const s = settings.find((x) => x.id === 'composure-properties-display');
  assert.ok(s, 'composure-properties-display is in the contract');
  assert.equal(s.kind, 'choice');
  assert.deepEqual(s.options.map((o) => [o.label, o.value]), [['List', 'composure-properties-display-list'], ['Strip', 'composure-properties-display-strip']]);
  assert.equal(s.default, 'composure-properties-display-list');
  assert.doesNotMatch(css, /composure-properties-display-list/, 'the default class does nothing');
});

test('every strip rule has the one scope: note class beats vault setting beats List', () => {
  assert.ok(strip.length >= 5, 'strip rules exist');
  for (const r of strip) {
    assert.ok(r.selector.startsWith(SCOPE), `unscoped or differently scoped: ${r.selector}`);
    assert.doesNotMatch(r.selector.slice(SCOPE.length), /composure-properties/, `${r.selector}`);
  }
});

test('the strip hides only the cssclasses row and never forces a folded block open', () => {
  for (const r of strip) {
    assert.doesNotMatch(r.body, /!important/, `${r.selector}`);
    assert.doesNotMatch(r.body, /visibility\s*:|opacity\s*:\s*0|pointer-events\s*:\s*none/, `${r.selector}`);
    if (/display\s*:\s*none/.test(r.body)) {
      assert.equal(r.selector.slice(SCOPE.length).trim(), '.metadata-property[data-property-key="cssclasses" i]', `${r.selector} hides something else`);
    }
    if (/\.metadata-content\b/.test(r.selector) && /display\s*:/.test(r.body)) {
      assert.match(r.selector, /\.metadata-container:not\(\.is-collapsed\) \.metadata-content$/, 'only an open block changes its content display');
    }
  }
  // The heading line (title, fold arrow, count) is not restyled by the strip.
  for (const r of strip) assert.doesNotMatch(r.selector, /metadata-properties-(heading|title)|collapse-indicator|::after|composure-properties-switch/, r.selector);
});

test('the per-note classes and the setting are in the user guide', () => {
  const guide = readFileSync(join(root, 'docs/user/writing.md'), 'utf8');
  for (const name of ['composure-properties-strip', 'composure-properties-list']) assert.ok(guide.includes(`\`${name}\``), `${name} is not in docs/user/writing.md`);
  const settingsGuide = readFileSync(join(root, 'docs/user/settings.md'), 'utf8');
  assert.ok(settingsGuide.includes('composure-properties-display-strip'), 'the setting is not in docs/user/settings.md');
});
