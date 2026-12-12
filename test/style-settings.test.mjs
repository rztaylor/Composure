// The optional Style Settings block (src/95-style-settings.css). The plugin
// reads a `/* @settings ... */` YAML comment from theme.css; these checks
// make sure the build keeps it, that it is well formed for the subset of
// YAML it uses, and that the settings and the CSS agree in both directions.
// Whether the plugin parses and applies it is checked in Obsidian.
import { test } from 'node:test';
import assert from 'node:assert/strict';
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

test('every class a setting can add is used in the CSS (its default may be a no-op)', () => {
  for (const i of byType('class-select')) {
    for (const { value } of i.options) {
      if (value === i.default) continue;
      assert.match(cssOnly, new RegExp(`body\\.${value}\\b`), `class ${value} is not used`);
    }
  }
  for (const i of byType('class-toggle')) assert.match(cssOnly, new RegExp(`body\\.${i.id}\\b`), `class ${i.id} is not used`);
});

test('every variable a setting writes is read by the CSS, with a fallback', () => {
  for (const i of items.filter((x) => x.type.startsWith('variable-'))) {
    assert.match(cssOnly, new RegExp(`var\\(--${i.id},`), `--${i.id} is not read with a fallback`);
    assert.doesNotMatch(cssOnly, new RegExp(`--${i.id}\\s*:`), `--${i.id} is declared by the theme`);
  }
});

test('every settings class and user variable in the CSS is offered by a setting', () => {
  const offered = new Set([
    ...byType('class-select').flatMap((i) => i.options.map((o) => o.value)),
    ...byType('class-toggle').map((i) => i.id),
  ]);
  const used = new Set([...cssOnly.matchAll(/body\.(composure-[\w-]+)/g)].map((m) => m[1]));
  for (const name of used) assert.ok(offered.has(name), `body.${name} has no setting`);
  const variables = new Set(items.map((i) => i.id));
  for (const [, name] of cssOnly.matchAll(/var\(--(composure-user-[\w-]+)/g)) {
    assert.ok(variables.has(name), `--${name} has no setting`);
  }
});
