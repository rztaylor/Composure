// Table style classes (COM-67, src/62-tables.css). The class names are a
// public interface from 1.0: each must be used in the built CSS on the note
// wrapper of both views, and documented in the user guide. How they render is
// checked in Obsidian.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, builtCss } from './css.mjs';

const css = builtCss();
const guide = readFileSync(join(root, 'docs/user/writing.md'), 'utf8');
const CLASSES = ['numbers', 'striped', 'grid', 'tabular', 'small', 'nowrap', 'center'].map((n) => `composure-table-${n}`);

for (const name of CLASSES) {
  test(`${name} is a note class in both views and is in the user guide`, () => {
    assert.ok(
      css.includes(`.${name}:is(.markdown-preview-view, .markdown-source-view)`),
      `${name} is not used on the note wrapper`,
    );
    assert.ok(guide.includes(`\`${name}\``), `${name} is not in docs/user/writing.md`);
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

// Dataview tables (COM-73): Dataview's stylesheet resets its table cells with
// `.table-view-table > thead > tr > th` and `... > tbody > tr > td`. Composure
// restores its own header and row lines with one class more, and the grid
// class reaches those cells. How they render is checked in Obsidian.
test('Dataview table cells get Composure\'s header and row lines', () => {
  const rule = (selector) => {
    const at = css.indexOf(`${selector} {`);
    assert.notEqual(at, -1, `${selector} has no rule`);
    return css.slice(at, css.indexOf('}', at));
  };
  const th = rule('.markdown-rendered .table-view-table > thead > tr > th');
  assert.match(th, /font-size:\s*var\(--table-header-size\)/);
  assert.match(th, /font-weight:\s*var\(--table-header-weight\)/);
  assert.match(th, /border:\s*var\(--table-border-width\) solid var\(--table-header-border-color\)/);
  const td = rule('.markdown-rendered .table-view-table > tbody > tr > td');
  assert.match(td, /border:\s*var\(--table-border-width\) solid var\(--table-border-color\)/);
  assert.doesNotMatch(th + td, /!important/);
});

test('composure-table-grid reaches Dataview table cells', () => {
  const grid = '.composure-table-grid:is(.markdown-preview-view, .markdown-source-view) .table-view-table';
  assert.ok(css.includes(`${grid} > :is(thead, tbody) > tr > :is(th, td)`), 'no inline borders');
  assert.ok(css.includes(`${grid} > thead > tr > th`), 'no header top border');
});

// Print (COM-120): nothing scrolls on paper, so a no-wrap table wider than the
// page was cut at its edge. In print the class stops applying and cells wrap.
test('composure-table-nowrap does not apply in print', () => {
  const at = css.indexOf('.print .composure-table-nowrap {');
  assert.notEqual(at, -1, 'no print rule for composure-table-nowrap');
  assert.match(css.slice(at, css.indexOf('}', at)), /--table-white-space:\s*normal;/);
  assert.ok(at > css.indexOf('@media print'), 'the rule is outside @media print');
});
