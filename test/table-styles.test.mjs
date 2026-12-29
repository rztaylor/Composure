// Table style classes (COM-67, src/62-tables.css). The class names are a
// public interface from 1.0: each must be used in the built CSS on the note
// wrapper of both views, and documented in the user guide. How they render is
// checked in Obsidian.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, builtCss, partial, rules, value } from './css.mjs';

const css = builtCss();
const guide = readFileSync(join(root, 'docs/user/writing.md'), 'utf8');
const LOOKS = ['numbers', 'striped', 'grid', 'tabular', 'small', 'nowrap', 'center'];
const CLASSES = [...LOOKS, 'plain'].map((n) => `composure-table-${n}`);
const STYLES = ['everyday', 'editorial', 'technical', 'portfolio'];
const VIEWS = ':is(.markdown-preview-view, .markdown-source-view)';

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

test('gridlines reach Dataview table cells', () => {
  const body = (selector) => rules(css).find((r) => r.selector === selector).body;
  const th = body('.markdown-rendered .table-view-table > thead > tr > th');
  assert.equal(value(th, 'border-inline-width'), 'var(--composure-table-gridline, 0)');
  assert.equal(value(th, 'border-top-width'), 'var(--composure-table-gridline, var(--table-header-border-width))');
  assert.equal(value(body('.markdown-rendered .table-view-table > tbody > tr > td'), 'border-inline-width'), 'var(--composure-table-gridline, 0)');
});

// Looks by flag (COM-127): --composure-table-<look> and
// --composure-embed-seamless are empty when on and unset when off. The vault
// sets a flag per note style on body, the style's block reads it, and the
// note's own classes come last.
const FLAGS = [...LOOKS.map((l) => ({ look: `table-${l}`, off: 'composure-table-plain', file: 'src/62-tables.css' })), { look: 'embed-seamless', off: 'composure-embed-framed', file: 'src/68-embeds.css' }];
const declared = (body, property) => body.match(new RegExp(`${property}\\s*:([^;]*);`))?.[1].trim();
const styleBlocks = Object.fromEntries(STYLES.map((s) => [s, rules(partial('src/35-presets.css')).find((r) =>
  declared(r.body, '--composure-line-height') && (s === 'everyday' ? r.selector === 'body' : r.selector.includes(`:where(.composure-${s},`))).body]));

for (const { look, off, file } of FLAGS) {
  test(`${look}: the vault's choice for a style, then the note's off class, then its own class`, () => {
    const all = rules(partial(file));
    for (const s of STYLES) {
      const perStyle = `--composure-${s}-${look}`;
      // Only Technical's tables are not centred already.
      const offered = look !== 'table-center' || s === 'technical';
      assert.equal(declared(styleBlocks[s], `--composure-${look}`), offered ? `var(${perStyle})` : 'initial', s);
      const setters = all.filter((r) => r.selector === `body.composure-${s}-${look}`);
      assert.equal(setters.length, offered ? 1 : 0, `body.composure-${s}-${look}`);
      if (offered) assert.equal(declared(setters[0].body, perStyle), '', 'on is empty');
    }
    const at = (selector) => all.find((r) => r.selector === `${selector}${VIEWS}`);
    assert.equal(declared(at(`.${off}`).body, `--composure-${look}`), 'initial', `${off} switches it off`);
    assert.equal(declared(at(`.composure-${look}`).body, `--composure-${look}`), '', 'the note class switches it on');
    assert.ok(at(`.composure-${look}`).index > at(`.${off}`).index, 'the note class comes after the off class');
  });
}

test('the vault-wide seamless class of 1.0 still switches every style on', () => {
  const rule = rules(partial('src/68-embeds.css')).find((r) => r.selector === 'body.composure-embed-seamless');
  for (const s of STYLES) assert.equal(declared(rule.body, `--composure-${s}-embed-seamless`), '', s);
});

test('composure-embed-framed is in the user guide', () => assert.ok(guide.includes('`composure-embed-framed`')));

// A flag alone says nothing about what a table looks like without it, so
// every value worked out from one is read with a fallback.
test('a value that depends on a flag is always read with a fallback', () => {
  const derived = new Set();
  for (const { body } of rules(css)) for (const m of body.matchAll(/(--composure-[\w-]+)\s*:\s*var\(--composure-(?:table-(?:numbers|striped|grid|tabular|small|nowrap|center)|embed-seamless)\)\s+\S/g)) derived.add(m[1]);
  assert.ok(derived.size >= 15, `${derived.size} values`);
  for (const token of derived) {
    const reads = [...css.matchAll(new RegExp(`var\\(${token}(?![\\w-])\\s*(,)?`, 'g'))];
    assert.ok(reads.length > 0, `${token} is not read`);
    for (const r of reads) assert.ok(r[1], `${token} is read without a fallback`);
  }
});

// Print (COM-120): nothing scrolls on paper, so a no-wrap table wider than the
// page was cut at its edge. In print the class stops applying and cells wrap.
test('no wrapping does not apply in print, from the note or the vault', () => {
  const print = rules(partial('src/90-print.css')).filter((r) => r.selector === '.print .markdown-preview-view');
  assert.ok(print.some((r) => value(r.body, '--composure-table-nowrap') === 'initial'), 'the flag is not switched off in print');
});
