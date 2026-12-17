// The optional Style Settings block (src/95-style-settings.css). The plugin
// reads a `/* @settings ... */` YAML comment from theme.css; these checks
// make sure the build keeps it, that it is well formed for the subset of
// YAML it uses, and that the settings and the CSS agree in both directions.
// Whether the plugin parses and applies it is checked in Obsidian.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from '../scripts/build.mjs';

const css = build();
// The plugin's own pattern (obsidian-style-settings 1.0.9).
const SETTINGS = /\/\*!?\s*@settings[\r\n]+?([\s\S]+?)\*\//g;
const blocks = [...css.matchAll(SETTINGS)].map((m) => m[1]);
const yaml = blocks[0] ?? '';
const cssOnly = css.replace(SETTINGS, '').replace(/\/\*[\s\S]*?\*\//g, '');

const TYPES = new Set(['heading', 'info-text', 'class-toggle', 'class-select', 'variable-text', 'variable-number',
  'variable-number-slider', 'variable-select', 'variable-color', 'variable-themed-color', 'color-gradient']);

// Parse the list under `settings:` into items of scalar keys and option values.
function parse(text) {
  const items = [];
  let item = null;
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    assert.doesNotMatch(line, /\t/, `tab in the settings YAML: ${line}`);
    let m;
    if ((m = line.match(/^ {2}- (\w[\w-]*): ?(.*)$/))) {
      item = { [m[1]]: unquote(m[2]), options: [] };
      items.push(item);
    } else if (item && (m = line.match(/^ {4}(\w[\w-]*): ?(.*)$/))) {
      if (m[1] !== 'options') item[m[1]] = unquote(m[2]);
    } else if (item && (m = line.match(/^ {6}- label: (.+)$/))) {
      item.options.push({ label: unquote(m[1]) });
    } else if (item && (m = line.match(/^ {8}value: (.+)$/))) {
      item.options.at(-1).value = unquote(m[1]);
    } else if (!/^(name|id|settings):/.test(line)) {
      assert.fail(`unexpected line in the settings YAML: ${line}`);
    }
  }
  return items;
}
const unquote = (v) => v.trim().replace(/^'(.*)'$/, '$1').replace(/^"(.*)"$/, '$1');

const items = parse(yaml);
const byType = (type) => items.filter((i) => i.type === type);

test('theme.css carries exactly one @settings block for Composure', () => {
  assert.equal(blocks.length, 1);
  assert.match(yaml, /^name: Composure$/m);
  assert.match(yaml, /^id: composure$/m);
});

test('every setting has a unique id, a title and a known type', () => {
  const ids = items.map((i) => i.id);
  assert.ok(ids.length >= 10);
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids');
  for (const i of items) {
    assert.ok(i.title, `${i.id} has no title`);
    assert.ok(TYPES.has(i.type), `${i.id} has unknown type ${i.type}`);
    assert.match(i.id, /^composure-[a-z0-9-]+$/, `${i.id} is not a composure- id`);
  }
});

test('selects have options with values, and their default is one of them', () => {
  for (const i of [...byType('class-select'), ...byType('variable-select')]) {
    assert.ok(i.options.length >= 2, `${i.id} has options`);
    const values = i.options.map((o) => o.value);
    assert.ok(values.every(Boolean), `${i.id} has an option without a value`);
    assert.equal(new Set(values).size, values.length, `${i.id} repeats a value`);
    assert.ok(values.includes(i.default), `${i.id} default ${i.default} is not an option`);
  }
  const classValues = byType('class-select').flatMap((i) => i.options.map((o) => o.value));
  assert.equal(new Set(classValues).size, classValues.length, 'class values are shared between selects');
});

// The settings contract (settings-contract.json) is the source of truth and is
// checked against the CSS in test/settings-contract.test.mjs. Until COM-84
// removes this block, it must offer exactly what the contract lists.
test('the @settings block offers exactly the settings in the contract', () => {
  const contract = JSON.parse(readFileSync(new URL('../settings-contract.json', import.meta.url), 'utf8'));
  const KIND = { 'class-select': 'choice', 'class-toggle': 'toggle', 'variable-select': 'variable-choice',
    'variable-themed-color': 'themed-colour', 'info-text': 'info' };
  const fromBlock = [];
  for (const i of items) {
    if (i.type === 'heading') { fromBlock.push({ section: i.id, title: i.title }); continue; }
    const s = { id: i.id, title: i.title, kind: KIND[i.type], description: i.description };
    if (i.type === 'class-select' || i.type === 'variable-select') {
      s.default = i.default;
      s.options = i.options.map(({ label, value }) => ({ label, value }));
    }
    if (i.type === 'class-toggle') { s.class = i.id; s.default = i.default === 'true'; }
    if (i.type.startsWith('variable-')) s.variable = `--${i.id}`;
    if (i.type === 'variable-themed-color') s.default = { light: i['default-light'], dark: i['default-dark'] };
    fromBlock.push(s);
  }
  const fromContract = contract.sections.flatMap((sec) => [{ section: sec.id, title: sec.title },
    ...sec.settings.map(({ id, title, kind, description, default: d, options, class: c, variable }) =>
      ({ id, title, kind, description, default: d, options, class: c, variable }))]);
  const clean = (list) => JSON.parse(JSON.stringify(list));
  assert.deepEqual(clean(fromBlock), clean(fromContract));
});
