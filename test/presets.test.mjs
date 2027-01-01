// Structural checks of the per-note presets. Rendering is checked in
// Obsidian; these guard the contract that the CSS can show without a browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from '../scripts/build.mjs';
import { root, stripComments, builtCss, partial, rules, parts, value, tokens } from './css.mjs';

const PRESETS = ['editorial', 'technical', 'portfolio']; // priority order, lowest first

const presetCss = readFileSync(join(root, 'src/35-presets.css'), 'utf8');
const presetRules = rules(presetCss).filter((r) => /\.composure-(editorial|technical|portfolio)\b/.test(r.selector));
// Every style's selector also lists the other styles' classes, to leave a
// note with one of them out of the default (COM-126), so the style is the
// class that opens its :where().
const styleOf = (selector) => selector.match(/:where\(\.composure-(editorial|technical|portfolio),/)?.[1] ?? 'everyday';
const isEditorial = (selector) => styleOf(selector) === 'editorial';
const isTechnical = (selector) => styleOf(selector) === 'technical';
const isPortfolio = (selector) => styleOf(selector) === 'portfolio';
const wrapperParts = (selector) => parts(selector).filter((p) => !/^body\b/.test(p));
// Everyday (COM-92): the default for a note without a style class, the
// token block on plain body. It has no class of its own.
const everydayRules = rules(presetCss).filter((r) => r.selector === 'body' && tokens(r.body).includes('--composure-line-height'));
const [everydayRule] = everydayRules;

test('theme.css names all three preset classes', () => {
  const css = build();
  for (const name of PRESETS) assert.match(css, new RegExp(`\\.composure-${name}\\b`));
});

test('no rule puts a preset class on body or html', () => {
  for (const { selector } of rules(build())) {
    for (const part of selector.split(',')) {
      assert.doesNotMatch(
        part,
        /\b(body|html)[.:#\w-]*\.composure-(editorial|technical|portfolio)(?![\w-])/,
        `preset class on body/html: ${part.trim()}`,
      );
    }
  }
});

test('each preset is one block, in priority order Editorial < Technical < Portfolio', () => {
  const order = presetRules.map((r) => styleOf(r.selector));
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

test('Everyday is one block on plain body, before the presets', () => {
  assert.equal(everydayRules.length, 1, 'Everyday is not exactly one block on body');
  assert.ok(presetCss.indexOf(everydayRule.body) < presetCss.indexOf(presetRules[0].selector), 'Everyday comes first');
});

test('Everyday and every preset set the same complete set of tokens', () => {
  const [first, ...rest] = [everydayRule, ...presetRules].map((r) => tokens(r.body));
  assert.ok(first.length > 5, 'presets set tokens');
  for (const set of rest) assert.deepEqual(set, first, 'presets differ in which tokens they set');
});

test('Everyday headings are plain: no rule on H1-H3, in the text font', () => {
  const v = (t) => value(everydayRule.body, t);
  for (const t of ['--composure-h1-rule', '--composure-h2-rule', '--composure-h3-rule']) assert.equal(v(t), 'none', t);
  assert.equal(v('--composure-note-heading-font'), 'var(--font-text)');
});

// The heading font (--composure-heading-font: Public Sans, or a text font
// set in Appearance; no setting since COM-113) reaches headings only
// through each style's --composure-note-heading-font, which Everyday sets to
// the text font and Editorial and Portfolio to the serif (COM-95, COM-96):
// one mechanism, no per-element exceptions. H3 reads --composure-h3-font,
// the heading font in every style but Editorial, whose H3 is a label in the
// text font.
test('headings take the note style heading font; only Technical reads the heading font', () => {
  const css = stripComments(build());
  for (const m of css.matchAll(/(--h[1-6]-font)\s*:\s*([^;]+);/g)) {
    assert.equal(m[2].trim(), m[1] === '--h3-font' ? 'var(--composure-h3-font)' : 'var(--composure-note-heading-font)', m[1]);
  }
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const editorial = isEditorial(selector);
    assert.equal(value(body, '--composure-h3-font'), editorial ? 'var(--font-text)' : 'var(--composure-note-heading-font)', selector);
    if (editorial || isPortfolio(selector)) assert.equal(value(body, '--composure-note-heading-font'), 'var(--composure-serif-font)', selector);
  }
  const readers = rules(css).filter((r) => r.body.includes('var(--composure-heading-font)'));
  assert.deepEqual(readers.map((r) => r.selector), presetRules.filter((r) => isTechnical(r.selector)).map((r) => r.selector), 'blocks that read the Heading font');
  for (const { body } of readers) {
    const uses = [...body.matchAll(/([\w-]+)\s*:[^;]*var\(--composure-heading-font\)/g)].map((m) => m[1]);
    assert.deepEqual(uses, ['--composure-note-heading-font']);
  }
});

test('preset tokens on the wrapper skip nested (embedded) note wrappers', () => {
  for (const { selector } of presetRules) {
    for (const part of wrapperParts(selector)) {
      assert.match(part, /:not\(:where\(\.markdown-preview-view \*, \.markdown-source-view \*\)\)/);
    }
  }
});

// The vault's default note style (COM-126): a note that names no style takes
// the style's own block, through one more branch of the same selector, so the
// default and the class can never differ. It reaches wrappers, not body: the
// blocks read variables that are set on the wrapper. composure-everyday has
// no rule of its own; it only keeps a note out of the default.
const UNSTYLED = ':not(.composure-everyday, .composure-editorial, .composure-technical, .composure-portfolio)';
const styled = (style) => `:where(.composure-${style}, body.composure-default-${style} ${UNSTYLED})`;
const WRAPPER = ':where(.markdown-preview-view, .markdown-source-view)';
const TOP_LEVEL = ':not(:where(.markdown-preview-view *, .markdown-source-view *))';

test('the default note style shares the block of the style it names', () => {
  assert.deepEqual(presetRules.map((r) => r.selector), PRESETS.map((p) => `${WRAPPER}${styled(p)}${TOP_LEVEL}`));
});

test('every other rule about one note style reaches the notes that have it by default', () => {
  for (const { selector } of rules(build())) {
    for (const p of PRESETS) {
      const named = new RegExp(`\\.composure-${p}(?![\\w-])`);
      if (named.test(selector.replaceAll(UNSTYLED, ''))) assert.ok(selector.includes(`body.composure-default-${p} ${UNSTYLED}`), `${p} only by class: ${selector}`);
    }
  }
});

test('no default class is set for Everyday, and composure-everyday only opts out', () => {
  const css = builtCss();
  assert.doesNotMatch(css, /composure-default-everyday/);
  assert.doesNotMatch(css.replaceAll(UNSTYLED, ''), /\.composure-everyday(?![\w-])/);
});

// No setting that
// overrides a note style's own look (removed in COM-113): per-style widths,
// heading treatments, callout layout, table alignment, heading font and
// Ruled title. Composure Companion may still put an old class on body from
// its stored data; no rule may match it.
const REMOVED = /composure-(width-(everyday|editorial|technical|portfolio)-|h[1-6]-(preset|plain|rule-above|bottom-rule|band|left-border)\b|callouts-(boxed|bare|preset)\b|tables-(start|preset)\b|heading-font-|title-ruled\b)/;
test('no rule names a removed setting class', () => {
  for (const { selector } of rules(build())) assert.doesNotMatch(selector, REMOVED, selector);
  for (const { selector } of presetRules) assert.ok(!parts(selector).includes('body'), `a preset block selects body: ${selector}`);
});

// Widths (COM-21, COM-88): one class block per width in priority order
// Standard < Wider < Full, after the presentations, the class only inside
// :where() on wrappers that skip nested notes, the same tokens in every
// block. A note without a width class takes its presentation's own width:
// every presentation sets the width from its own token, which plain body
// sets (Technical Wider, the others Standard; no setting, COM-113).
const WIDTHS = ['standard', 'wide', 'full'];
const DEFAULT_WIDTHS = { everyday: 'standard', editorial: 'standard', technical: 'wide', portfolio: 'standard' };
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

// Standard differs by style (COM-95: Editorial's is narrower; COM-96:
// Portfolio's narrower still), so the Standard class takes the style's own
// Standard, which every style sets.
const STANDARD = { everyday: 'var(--composure-width-standard)', technical: 'var(--composure-width-standard)', portfolio: 'var(--composure-width-standard-portfolio)', editorial: 'var(--composure-width-standard-editorial)' };
const widthValue = (style, w) => (w === 'standard' ? STANDARD[style] : `var(--composure-width-${w})`);

test('every width class sets the same tokens, from the width values', () => {
  for (const [i, { body }] of widthRules.entries()) {
    assert.deepEqual(tokens(body), ['--composure-note-width', '--composure-width-scaled']);
    assert.equal(value(body, '--composure-note-width'), WIDTHS[i] === 'standard' ? 'var(--composure-note-standard-width)' : `var(--composure-width-${WIDTHS[i]})`);
    assert.equal(value(body, '--composure-width-scaled'), WIDTHS[i] === 'full' ? '0' : '1');
  }
});

test('every presentation sets its width from its own default token, and its own Standard', () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const p = styleOf(selector);
    assert.equal(value(body, '--composure-note-width'), `var(--composure-${p}-width)`);
    assert.equal(value(body, '--composure-note-standard-width'), STANDARD[p]);
    assert.equal(value(body, '--composure-width-scaled'), `var(--composure-${p}-width-scaled)`);
  }
});

test("plain body sets each presentation's own width: Technical Wider, the others Standard", () => {
  const defaults = rules(presetCss).filter((r) => r.selector === 'body' && tokens(r.body).includes('--composure-technical-width'));
  assert.equal(defaults.length, 1, 'one block');
  for (const [p, w] of Object.entries(DEFAULT_WIDTHS)) {
    assert.equal(value(defaults[0].body, `--composure-${p}-width`), widthValue(p, w), p);
    assert.equal(value(defaults[0].body, `--composure-${p}-width-scaled`), '1', p);
  }
});

// The title's short rule (COM-95) is Editorial's alone; the other styles
// have none, and every style sets the token.
test('only Editorial draws a short rule under the title', () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    assert.equal(value(body, '--composure-h1-title-mark-width'), isEditorial(selector) ? '2.2em' : '0px', selector);
  }
});

// Technical's H2 has a rule above (COM-93), between the section gap and
// its text; no other heading of any style has one.
const LEVELS = [1, 2, 3];
const ABOVE = ['width', 'color', 'gap'].map((k) => `rule-above-${k}`);
const above = (body, level) => Object.fromEntries(ABOVE.map((k) => [k, value(body, `--composure-h${level}-${k}`)]));
const NO_RULE_ABOVE = { 'rule-above-width': '0px', 'rule-above-color': 'currentcolor', 'rule-above-gap': '0em' };
const ruleAbove = (width, color) => ({ 'rule-above-width': width, 'rule-above-color': color, 'rule-above-gap': '0.4em' });
const RULE_ABOVE = ruleAbove('2px', 'var(--composure-ink)');

// Every heading token the view adapters read is set in every style block
// (or worked out from those on the view, 30-typography.css) and read
// without a fallback, so every view reads a defined value (Everyday and
// every preset set the same set). The tokens no style set, read with a
// fallback (fill, padding, start rules, the H1 and H3 rule above), were
// removed in COM-117.
test('every heading token the adapters read is set by every note style', () => {
  // Tokens worked out from the style's on the view (30-typography.css) count as set.
  const typography = rules(partial('src/30-typography.css'));
  const derived = typography.filter((r) => r.selector === ':where(.markdown-preview-view, .markdown-source-view)').flatMap((r) => tokens(r.body));
  const styleTokens = new Set([...tokens(everydayRule.body), ...derived]);
  const adapters = ['src/40-reading-view.css', 'src/50-editor.css']
    .map(partial).join('\n');
  const reads = [...adapters.matchAll(/var\((--composure-h[1-3]-[\w-]+)\s*(,)?/g)];
  assert.ok(reads.length > 20, 'the adapters read heading tokens');
  for (const [, token, comma] of reads) {
    assert.ok(!comma, `${token} is read with a fallback: set it in every note style instead`);
    assert.ok(styleTokens.has(token), `${token} is read but not set by the note styles`);
  }
});

// What the removed heading treatments needed (COM-113, COM-117): a fill,
// padding, a start rule and the pull into the margin on H1-H3, and a rule
// above on H1 and H3.
test('no heading fill, padding, start rule or pull token is left', () => {
  assert.doesNotMatch(builtCss(), /--composure-(h[1-3]-(fill|pad-(block|inline)|edge-\w+)|h[13]-rule-above-\w+|heading-pull|pull-(start|end)|band-fill|edge-(width|x)|pad-[xy])\b/);
});

// Both views draw the same heading look (Reading View and Live Preview
// parity): every alignment and case token the note styles set is read by
// both adapters (italics reach both views through Obsidian's --hN-style,
// 30-typography.css).
test('Reading View and Live Preview both draw each heading alignment and case token', () => {
  const read = (f) => new Set([...partial(f).matchAll(/var\((--composure-h[1-3]-(?:align|transform))\)/g)].map((m) => m[1]));
  const [reading, live] = ['src/40-reading-view.css', 'src/50-editor.css'].map(read);
  const set = tokens(everydayRule.body).filter((t) => /^--composure-h[1-3]-(align|transform)$/.test(t));
  assert.ok(set.length >= 5, 'the note styles set heading alignment and case');
  for (const token of set) {
    assert.ok(reading.has(token), `${token}: Reading View`);
    assert.ok(live.has(token), `${token}: Live Preview`);
  }
});

test("Technical's H2 has a rule above; no other style rules or shades a heading", () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const technical = isTechnical(selector);
    assert.deepEqual(above(body, 2), technical ? RULE_ABOVE : NO_RULE_ABOVE, `H2 rule above in ${selector}`);
  }
  const technical = presetRules.find((r) => isTechnical(r.selector)).body;
  for (const level of LEVELS) assert.equal(value(technical, `--composure-h${level}-rule`), 'none', `Technical H${level} rule below`);
});

// Tables (COM-93, COM-128): where a narrow table sits is one flag, whose
// default for each style is tested in table-styles.test.mjs.
test('a table that is not centred sits at the start', () => {
  const margins = rules(partial('src/62-tables.css')).map((r) => value(r.body, 'margin-inline')).filter(Boolean);
  assert.deepEqual(margins, ['var(--composure-table-centred, 0)']);
});

// Editorial's Journal (COM-95): a standfirst, a centred serif title and
// opening H1 with a short rule, H3 as a capital label, a short break.
const STANDFIRST = ['font', 'size', 'line-height', 'color', 'align'].map((k) => `--composure-standfirst-${k}`);
const editorialRule = presetRules.find((r) => isEditorial(r.selector));

// Portfolio's opening paragraph (COM-96) is only centred and a little
// larger, through the same tokens: its font, line height and colour stay
// initial, so it keeps the note's own serif and ink.
const PORTFOLIO_STANDFIRST = { '--composure-standfirst-size': '1.125em', '--composure-standfirst-align': 'center' };

test('only Editorial and Portfolio have a standfirst; every other token stays initial', () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const editorial = isEditorial(selector);
    for (const token of STANDFIRST) {
      const v = value(body, token);
      if (editorial) assert.notEqual(v, 'initial', `${token} in Editorial`);
      else if (isPortfolio(selector)) assert.equal(v, PORTFOLIO_STANDFIRST[token] ?? 'initial', `${token} in Portfolio`);
      else assert.equal(v, 'initial', `${token} in ${selector}`);
    }
  }
  assert.equal(value(editorialRule.body, '--composure-standfirst-font'), 'var(--composure-serif-font)');
  assert.equal(value(editorialRule.body, '--composure-standfirst-color'), 'var(--composure-muted)');
  assert.equal(value(editorialRule.body, '--composure-standfirst-align'), 'center');
});

test('the standfirst is read without fallbacks in both views and print, never inside an embed', () => {
  for (const f of ['src/40-reading-view.css', 'src/50-editor.css', 'src/90-print.css']) {
    const css = partial(f);
    const standfirst = rules(css).filter((r) => r.body.includes('--composure-standfirst-'));
    assert.ok(standfirst.length > 0, `${f} styles the standfirst`);
    for (const { selector, body } of standfirst) {
      for (const token of STANDFIRST) assert.ok(body.includes(`var(${token})`), `${f}: ${token} read without a fallback`);
      if (f.includes('40-')) for (const p of parts(selector)) assert.match(p, /:not\(\.markdown-embed \*\)/, `${p} skips embeds`);
      if (f.includes('50-')) for (const p of parts(selector)) assert.match(p, /^\.cm-s-obsidian:where\(\.is-live-preview\) \.cm-line:where\(\.cm-contentContainer > \.cm-content > /, `${p} reads the note's own lines, not a cell editor's`);
      if (f.includes('90-')) for (const p of parts(selector)) assert.match(p, /^\.print > \.markdown-preview-view > \.mod-frontmatter \+ div/, `${p} is the printed note's first block`);
    }
  }
});

test('in Live Preview a closed comment does not stop the standfirst, but one that runs on does (COM-104)', () => {
  const [line] = rules(partial('src/50-editor.css')).filter((r) => r.body.includes('--composure-standfirst-'));
  assert.ok(line.selector.includes(':has(> .cm-comment-start:first-child):not(:has(> .cm-comment-end))'), 'only an unclosed comment is left out');
  assert.equal(line.selector.match(/cm-comment-start/g).length, 1, 'no other condition mentions comments');
});

test("no style's H4 has taller capitals than its H3 (COM-134)", () => {
  // Capital height as a share of the font size: Inter (Obsidian's default
  // text font) 0.727, Source Serif 4 0.67. Only Editorial's H3 is in another
  // font than its H4, so elsewhere the sizes compare directly.
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const size = (level) => parseFloat(value(body, `--composure-h${level}-size`));
    const [h3, h4] = isEditorial(selector) ? [0.727, 0.67] : [1, 1];
    assert.ok(size(3) * h3 > size(4) * h4, `${selector}: H3 ${size(3)}em, H4 ${size(4)}em`);
  }
});

test("Editorial's title and opening H1 are centred, H3 is a capital label and no heading is ruled; the short rule's room is worked out once", () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const editorial = isEditorial(selector);
    assert.equal(value(body, '--composure-h1-align'), editorial || isPortfolio(selector) ? 'center' : 'start', selector);
    assert.equal(value(body, '--composure-h3-transform'), editorial ? 'uppercase' : 'none', selector);
  }
  for (const [k, v] of [['h1-weight', '400'], ['h2-weight', '400'], ['h3-weight', '700'], ['h2-size', '1.75em'], ['h3-size', '0.9375em'], ['h3-tracking', '0.09em']]) {
    assert.equal(value(editorialRule.body, `--composure-${k}`), v, `Editorial ${k}`);
  }
  for (const level of LEVELS) {
    assert.equal(value(editorialRule.body, `--composure-h${level}-rule`), 'none', `Editorial H${level} has no full-width rule`);
  }
  // The short rule's room (its gap and 1px, or nothing when 0px wide) is
  // worked out once for the title and once for an opening H1, on the view;
  // the views and print read those tokens. (The short rule's width in every
  // style is checked above.)
  const room = rules(build()).filter((r) => /min\(var\(--composure-[\w-]*mark-width\), 1px\)/.test(r.body));
  assert.equal(room.length, 1, 'one rule works out the room');
  assert.deepEqual(tokens(room[0].body).filter((t) => t.endsWith('-mark-room')), ['--composure-h1-title-mark-room', '--composure-title-mark-room']);
});

test("Editorial's break is a short centred rule; other styles keep Obsidian's", () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const editorial = isEditorial(selector);
    assert.equal(value(body, '--composure-hr-max-width'), editorial ? '2.2em' : 'none', selector);
    assert.equal(value(body, '--composure-hr-color'), editorial ? 'var(--composure-ink)' : 'var(--composure-rule)', selector);
    assert.equal(value(body, '--composure-hr-space'), editorial ? '2.6em' : '2rem', selector);
  }
});

// Portfolio's Photobook (COM-96): a centred serif italic title and H1,
// centred spaced serif capitals for H2, a centred italic H3, serif body text
// a step larger in a narrow column; only Portfolio sets any of these.
const portfolioRule = presetRules.find((r) => isPortfolio(r.selector));
const PHOTOBOOK = {
  '--composure-h1-size': '2.5em', '--composure-h1-weight': '400', '--composure-h1-style': 'italic',
  '--composure-h2-size': '1.0625em', '--composure-h2-weight': '400', '--composure-h2-tracking': '0.14em', '--composure-h2-transform': 'uppercase', '--composure-h2-align': 'center',
  '--composure-h3-size': '1.125em', '--composure-h3-weight': '400', '--composure-h3-style': 'italic', '--composure-h3-align': 'center',
  '--composure-line-height': '1.7', '--composure-section-gap': '3', '--composure-text-scale': '1.0625', '--composure-note-text-font': 'var(--composure-serif-font)',
};
const PLAIN = { '--composure-h1-style': 'normal', '--composure-h2-transform': 'none', '--composure-h2-align': 'start', '--composure-h3-align': 'start', '--composure-h3-style': 'normal', '--composure-text-scale': '1', '--composure-note-text-font': 'var(--composure-interface-text-font)' };

test("Portfolio is the Photobook: serif italic title, spaced capital H2, italic H3, serif body text a step larger; the others are plain", () => {
  for (const [k, v] of Object.entries(PHOTOBOOK)) assert.equal(value(portfolioRule.body, k), v, `Portfolio ${k}`);
  for (const level of LEVELS) assert.equal(value(portfolioRule.body, `--composure-h${level}-rule`), 'none', `Portfolio H${level} has no rule`);
  assert.equal(value(portfolioRule.body, '--composure-h1-title-mark-width'), '0px', 'no short rule under the title');
  for (const { selector, body } of [everydayRule, ...presetRules].filter((r) => !isPortfolio(r.selector))) {
    for (const [k, v] of Object.entries(PLAIN)) assert.equal(value(body, k), v, `${k} in ${selector}`);
  }
  assert.match(presetCss, /--composure-width-standard-portfolio:\s*min\(69ch, 580px\);/);
});

// The body font reaches Obsidian through one mapping on the view; the body
// size only on the wrapper of a style whose text scale is not 1
// (Portfolio), from body-level copies of Obsidian's own values (no wrapper
// refers to itself), so every other style keeps Obsidian's px values for
// plugins that parse them. Properties, tables, callouts, embed titles and
// Bases views read the interface text font, the text font as Obsidian resolves it on body.
test('the body font is mapped once on the view, the size only where the style scales it; interface-like blocks read the interface text font', () => {
  const css = stripComments(build());
  const view = rules(css).filter((r) => r.selector === ':where(.markdown-preview-view, .markdown-source-view)' && r.body.includes('--font-text:'));
  assert.equal(view.length, 1, 'one font mapping');
  assert.equal(value(view[0].body, '--font-text'), 'var(--composure-note-text-font)');
  const SIZES = ['--font-text-size', '--font-preferred-size'];
  const everySize = rules(css).filter((r) => SIZES.some((t) => value(r.body, t) !== undefined));
  // In a hover preview the same wrapper takes the preview's own size (COM-105).
  const [preview, ...others] = everySize.filter((r) => r.selector.startsWith(':where(.hover-popover) '));
  assert.equal(others.length, 0, 'one preview size mapping');
  for (const t of SIZES) assert.equal(value(preview.body, t), 'var(--popover-font-size)', `${t} in a preview`);
  const sized = everySize.filter((r) => r !== preview);
  assert.equal(sized.length, 1, 'one size mapping');
  assert.equal(value(sized[0].body, '--font-text-size'), 'calc(var(--composure-text-size-base) * var(--composure-text-scale))');
  assert.equal(value(sized[0].body, '--font-preferred-size'), 'calc(var(--composure-preferred-size-base) * var(--composure-text-scale))');
  // Its selector is exactly the wrapper of the styles that scale their text.
  const scaled = [everydayRule, ...presetRules].filter((r) => value(r.body, '--composure-text-scale') !== '1');
  assert.deepEqual(scaled.map((r) => r.selector), [sized[0].selector], 'sizes are redefined exactly where the scale is not 1');
  assert.equal(preview.selector, `:where(.hover-popover) ${sized[0].selector}`, 'the preview rule covers the same note styles');
  assert.ok(everySize.indexOf(preview) > everySize.indexOf(sized[0]), 'and comes after the scaled sizes, at the same specificity');
  const defs = (token) => rules(css).filter((r) => value(r.body, token) !== undefined);
  for (const [token, v] of [['--composure-interface-text-font', 'var(--font-text)'], ['--composure-text-size-base', 'var(--font-text-size)'], ['--composure-preferred-size-base', 'var(--font-preferred-size)']]) {
    assert.deepEqual(defs(token).map((r) => [r.selector, value(r.body, token)]), [['body', v]], token);
  }
  // Nothing else sets the body font or Obsidian's sizes on a note.
  assert.equal(defs('--font-text').length, 1, '--font-text');
  for (const token of SIZES) assert.equal(defs(token).length, 2, `${token}: the note and its preview`);
  for (const [f, needle] of [['src/62-tables.css', '.markdown-rendered table'], ['src/66-callouts.css', '.markdown-rendered .callout'], ['src/67-properties.css', '.metadata-container'], ['src/68-embeds.css', '.markdown-embed-title'], ['src/68-embeds.css', '.bases-embed']]) {
    const found = rules(partial(f)).filter((r) => r.selector.includes(needle) && value(r.body, 'font-family') !== undefined);
    assert.ok(found.length > 0, `${f}: ${needle} sets a font`);
    for (const r of found) assert.equal(value(r.body, 'font-family'), 'var(--composure-interface-text-font)', `${f}: ${r.selector}`);
  }
  for (const f of ['src/67-properties.css', 'src/68-embeds.css']) assert.doesNotMatch(partial(f), /var\(--font-text\)/, `${f} reads the body font`);
});

// Callout layout (COM-113): Editorial's callouts are bare unless the callout
// has the option boxed; bare on a callout makes it bare in every style and
// wins over boxed. No body class but the default note style takes part.
test('Editorial callouts are bare unless boxed; bare wins in every style', () => {
  const css = stripComments(partial('src/66-callouts.css'));
  const selector = css.match(/\.markdown-rendered \.callout:is\([^{]*\{\s*--composure-bare-icon/)?.[0];
  assert.ok(selector, 'the bare layout rule');
  const inner = selector.match(/\.callout:is\(([\s\S]*)\):not\(\.patchwork/)[1];
  const arms = parts(inner);
  assert.equal(arms.length, 2, arms.join(' | '));
  assert.equal(arms[0], '[data-callout-metadata~="bare" i]');
  assert.match(arms[1], /\.composure-editorial:not\(\.composure-technical, \.composure-portfolio\)/);
  assert.ok(arms[1].includes(`body.composure-default-editorial ${UNSTYLED}`), 'and where Editorial is the default');
  assert.match(arms[1], /\*:not\(\[data-callout-metadata~="boxed" i\]\)$/);
  assert.doesNotMatch(selector.replace('body.composure-default-editorial', ''), /body\./);
});
