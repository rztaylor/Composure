// Table style classes (COM-67, src/62-tables.css). The class names are a
// public interface from 1.0: each must be used in the built CSS on the note
// wrapper of both views, and documented in the README. How they render is
// checked in Obsidian.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from '../scripts/build.mjs';
import { root } from '../scripts/contrast.mjs';

const css = build().replace(/\/\*[\s\S]*?\*\//g, '');
const readme = readFileSync(join(root, 'README.md'), 'utf8');
const CLASSES = ['numbers', 'striped', 'grid', 'tabular', 'small', 'nowrap', 'center'].map((n) => `composure-table-${n}`);

for (const name of CLASSES) {
  test(`${name} is a note class in both views and is in the README`, () => {
    assert.ok(
      css.includes(`.${name}:is(.markdown-preview-view, .markdown-source-view)`),
      `${name} is not used on the note wrapper`,
    );
    assert.ok(readme.includes(`\`${name}\``), `${name} is not in the README`);
  });
}

test('no other composure-table-* class exists', () => {
  const used = new Set([...css.matchAll(/\.(composure-table-[a-z]+)\b/g)].map((m) => m[1]));
  assert.deepEqual([...used].sort(), [...CLASSES].sort());
});

test('table style classes never set a width', () => {
  for (const [, body] of css.matchAll(/\.composure-table-[^{]*\{([^}]*)\}/g)) {
    assert.doesNotMatch(body, /(^|[\s;])(max-|min-)?width\s*:/, body.trim());
  }
});
