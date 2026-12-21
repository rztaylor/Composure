// Properties as a strip (COM-97, src/67-properties.css). How the strip
// renders and edits is checked in Obsidian; these guard what the CSS can show
// without a browser: which notes get it, and that it never hides a control.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, partial, parts, balanced, scopedRules } from './css.mjs';

const css = partial('src/67-properties.css');
const contract = JSON.parse(readFileSync(join(root, 'settings-contract.json'), 'utf8'));
const settings = contract.sections.flatMap((s) => s.settings);

const rules = scopedRules(css);
const strip = rules.filter((r) => /composure-properties-(strip|display-strip)/.test(r.scope));
// The branches of a :where() scope, split at its top-level commas.
const branches = (scope) => parts(scope.slice(7, -1));
const NOT_NESTED = ':where(.markdown-preview-view *, .markdown-source-view *)';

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
  const scopes = new Set(strip.map((r) => r.scope.replace(/\s+/g, ' ')));
  assert.equal(scopes.size, 1, `one scope for every strip rule: ${[...scopes].join(' | ')}`);
  const [scope] = strip.map((r) => r.scope);
  assert.match(scope, /^:where\(/, 'the scope has zero specificity');
  assert.equal(balanced(scope, 6), scope.length, 'the whole scope is one :where()');
  const [vault, note, ...more] = branches(scope);
  assert.equal(more.length, 0, 'two ways in: the vault setting and the note class');
  // The vault setting applies to a note without the List class.
  assert.match(vault, /^body\.composure-properties-display-strip /);
  assert.match(vault, /:not\([^)]*\.composure-properties-list\b/);
  assert.doesNotMatch(vault, /composure-properties-strip\b/);
  // The note's Strip class applies whatever the setting.
  assert.match(note, /\.composure-properties-strip\b/);
  assert.doesNotMatch(note, /body|composure-properties-(list|display)/);
  // Only the outermost wrapper: an embedded note's own class is not read.
  for (const b of [vault, note]) assert.ok(b.includes(NOT_NESTED), `nested wrappers are skipped: ${b}`);
  // No strip rule reads the classes again, and no other rule reads them.
  for (const r of strip) assert.doesNotMatch(r.target, /composure-properties/, r.target);
  for (const r of rules.filter((x) => !strip.includes(x))) assert.doesNotMatch(r.scope + r.target, /composure-properties/, r.target);
});

test('the strip hides only the cssclasses row and never forces a folded block open', () => {
  for (const r of strip) {
    assert.doesNotMatch(r.body, /!important/, r.target);
    assert.doesNotMatch(r.body, /visibility\s*:|opacity\s*:\s*0|pointer-events\s*:\s*none/, r.target);
    if (/display\s*:\s*none/.test(r.body)) {
      assert.equal(r.target, '.metadata-property[data-property-key="cssclasses" i]', `${r.target} hides something else`);
    }
    if (/\.metadata-content\b/.test(r.target) && /display\s*:/.test(r.body)) {
      assert.match(r.target, /^\.metadata-container:not\(\.is-collapsed\) \.metadata-content$/, 'only an open block changes its content display');
    }
  }
  // The heading line (title, fold arrow, count) is not restyled by the strip.
  for (const r of strip) assert.doesNotMatch(r.target, /metadata-properties-(heading|title)|collapse-indicator|::after|composure-properties-switch/, r.target);
});

test('the per-note classes and the setting are in the user guide', () => {
  const guide = readFileSync(join(root, 'docs/user/writing.md'), 'utf8');
  for (const name of ['composure-properties-strip', 'composure-properties-list']) assert.ok(guide.includes(`\`${name}\``), `${name} is not in docs/user/writing.md`);
  const settingsGuide = readFileSync(join(root, 'docs/user/settings.md'), 'utf8');
  assert.ok(settingsGuide.includes('composure-properties-display-strip'), 'the setting is not in docs/user/settings.md');
});

test('the fold arrow and the PROPERTIES label share one size, so their line boxes match (COM-109)', () => {
  const size = (target) => rules.find((r) => !r.scope.includes('composure-properties') && r.target === target)?.body.match(/font-size:\s*([^;]+);/)?.[1].trim();
  assert.match(rules.find((r) => r.target === '.metadata-properties-heading').body, /--composure-properties-title-size:/);
  assert.equal(size('.metadata-properties-title'), 'var(--composure-properties-title-size)');
  assert.equal(size('.metadata-properties-heading .collapse-indicator'), 'var(--composure-properties-title-size)');
});
