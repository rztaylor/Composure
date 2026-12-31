// The settings contract (settings-contract.json): every setting the theme
// reads, for the companion plugin to show and apply (COM-83). These checks
// keep the contract and the built CSS in agreement in both directions, so a
// renamed class or variable fails here before the plugin sets a dead name.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from '../scripts/build.mjs';
import { stripComments, preludes } from './css.mjs';

const contract = JSON.parse(readFileSync(new URL('../settings-contract.json', import.meta.url), 'utf8'));
const css = build();
// CSS without comments.
const cssOnly = stripComments(css);
const rules = preludes(css).map((p) => p.split(',').map((s) => s.trim()));

const KINDS = new Set(['choice', 'toggle', 'style-toggle', 'variable-choice', 'themed-colour', 'info']);
const settings = contract.sections.flatMap((s) => s.settings);
const ofKind = (kind) => settings.filter((s) => s.kind === kind);
const STYLES = ['everyday', 'technical', 'editorial', 'portfolio'];
const styleClasses = () => ofKind('style-toggle').flatMap((s) => Object.values(s.classes));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&');

test('the contract names its theme, a whole-number version and its sections', () => {
  assert.equal(contract.theme, 'Composure');
  assert.ok(Number.isInteger(contract.version) && contract.version >= 1, 'version is a whole number from 1');
  assert.ok(contract.sections.length >= 1);
  for (const s of contract.sections) {
    assert.match(s.id, /^composure-section-[a-z-]+$/, `section id ${s.id}`);
    assert.ok(s.title, `${s.id} has a title`);
    assert.ok(s.settings.length >= 1, `${s.id} has settings`);
  }
});

test('every setting has a unique id, a title and a known kind', () => {
  const ids = [...contract.sections.map((s) => s.id), ...settings.map((s) => s.id)];
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids');
  for (const s of settings) {
    assert.match(s.id, /^composure-[a-z0-9-]+$/, `${s.id} is not a composure- id`);
    assert.ok(s.title, `${s.id} has no title`);
    assert.ok(KINDS.has(s.kind), `${s.id} has unknown kind ${s.kind}`);
    if (s.kind === 'info') assert.ok(s.description, `${s.id} is help text without text`);
  }
});

// The companion plugin shows each description under its setting; one short
// line keeps the page scannable (COM-85). Detail belongs in docs/user/settings.md.
test('every description fits one line of at most 90 characters', () => {
  for (const s of settings) {
    if (s.description) assert.ok(s.description.length <= 90, `${s.id} description is ${s.description.length} characters`);
  }
});

test('choices have distinct labelled options and a default among them', () => {
  for (const s of [...ofKind('choice'), ...ofKind('variable-choice')]) {
    assert.ok(s.options.length >= 2, `${s.id} has options`);
    const values = s.options.map((o) => o.value);
    assert.ok(s.options.every((o) => o.label && typeof o.value === 'string' && o.value), `${s.id} option without label or value`);
    assert.equal(new Set(values).size, values.length, `${s.id} repeats a value`);
    assert.ok(values.includes(s.default), `${s.id} default ${s.default} is not an option`);
  }
  const classes = [...ofKind('choice').flatMap((s) => s.options.map((o) => o.value)), ...ofKind('toggle').map((s) => s.class), ...styleClasses()];
  assert.equal(new Set(classes).size, classes.length, 'a class belongs to two settings');
  for (const c of classes) assert.match(c, /^composure-[a-z0-9-]+$/, `class ${c}`);
});

test('every class the contract names is used on body by the theme', () => {
  for (const s of ofKind('choice')) {
    for (const { value } of s.options) {
      if (value === s.default) continue;
      assert.match(cssOnly, new RegExp(`body\\.${esc(value)}(?![\\w-])`), `class ${value} is not used`);
    }
  }
  for (const s of ofKind('toggle')) {
    assert.equal(s.default, false, `${s.id} toggles start off`);
    assert.match(cssOnly, new RegExp(`body\\.${esc(s.class)}(?![\\w-])`), `class ${s.class} is not used`);
  }
  for (const c of styleClasses()) assert.match(cssOnly, new RegExp(`body\\.${esc(c)}(?![\\w-])`), `class ${c} is not used`);
});

test('a style toggle names a class for each note style it is offered for', () => {
  assert.ok(ofKind('style-toggle').length > 0);
  for (const s of ofKind('style-toggle')) {
    const styles = Object.keys(s.classes);
    assert.ok(styles.length > 0 && styles.every((x) => STYLES.includes(x)), `${s.id}: ${styles}`);
    for (const x of styles) assert.ok(s.classes[x].startsWith(`composure-${x}-`), `${s.id}: ${s.classes[x]} for ${x}`);
    assert.deepEqual([...styles].sort(), [...STYLES].sort(), `${s.id} is offered for every style`);
  }
});

// `default` lists the styles a look is on for by itself; the class is then
// the one that switches it off (COM-128).
test('a style toggle that is on by default names the class that switches it off', () => {
  const of = (look) => settings.find((s) => s.id === `composure-style-table-${look}`);
  assert.deepEqual(of('center').default, ['everyday', 'editorial', 'portfolio']);
  assert.deepEqual(of('wide').default, ['portfolio']);
  for (const s of ofKind('style-toggle')) {
    for (const x of STYLES) {
      const variable = s.classes[x].replace(/-(left|contained)$/, (m) => (m === '-left' ? '-center' : '-wide'));
      const body = cssOnly.match(new RegExp(`body\\.${esc(s.classes[x])}\\s*\\{([^}]*)\\}`))[1];
      const off = new RegExp(`--${esc(variable)}:\\s*initial`).test(body);
      assert.equal(off, (s.default ?? []).includes(x), `${s.id} for ${x}`);
    }
  }
});

// Body classes of an earlier contract that still work, for an older plugin
// or a snippet; the plugin no longer sets them.
const LEGACY = new Set(['composure-embed-seamless']);

test('a default class changes nothing, so leaving a setting at its default can add no class', () => {
  for (const s of ofKind('choice')) {
    for (const selectors of rules) {
      if (!selectors.some((sel) => new RegExp(`body\\.${esc(s.default)}(?![\\w-])`).test(sel))) continue;
      assert.ok(selectors.includes('body'), `body.${s.default} appears without plain body beside it: ${selectors.join(', ')}`);
    }
  }
});

test('every variable the contract names is read by the theme with a fallback and never declared', () => {
  for (const s of [...ofKind('variable-choice'), ...ofKind('themed-colour')]) {
    assert.match(s.variable, /^--composure-user-[a-z0-9-]+$/, `${s.id} variable ${s.variable}`);
    assert.match(cssOnly, new RegExp(`var\\(${esc(s.variable)},`), `${s.variable} is not read with a fallback`);
    assert.doesNotMatch(cssOnly, new RegExp(`${esc(s.variable)}\\s*:`), `${s.variable} is declared by the theme`);
  }
  for (const s of ofKind('themed-colour')) {
    for (const mode of ['light', 'dark']) assert.match(s.default[mode], /^#[0-9A-Fa-f]{6}$/, `${s.id} ${mode} default`);
  }
});

test('every setting class and user variable in the theme is in the contract', () => {
  const classes = new Set([...ofKind('choice').flatMap((s) => s.options.map((o) => o.value)), ...ofKind('toggle').map((s) => s.class), ...styleClasses(), ...LEGACY]);
  for (const [, name] of cssOnly.matchAll(/body\.(composure-[\w-]+)/g)) {
    assert.ok(classes.has(name), `body.${name} is not in the contract`);
  }
  const variables = new Set(settings.map((s) => s.variable).filter(Boolean));
  for (const [, name] of cssOnly.matchAll(/var\((--composure-user-[\w-]+)/g)) {
    assert.ok(variables.has(name), `${name} is not in the contract`);
  }
});

// Composure Companion applies the settings (COM-84): the theme no longer
// carries a block for the archived Style Settings plugin, which would offer
// the same options a second time and could disagree with the companion.
test('the theme carries no Style Settings block', () => {
  assert.doesNotMatch(css, /\/\*!?\s*@settings/, 'an @settings comment');
  assert.doesNotMatch(cssOnly, /style-settings|obsidian-style-settings/, 'CSS for the Style Settings plugin');
});
