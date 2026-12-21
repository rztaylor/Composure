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
const value = (body, token) => body.match(new RegExp(`${token}\\s*:\\s*([^;]+);`))?.[1].trim();
// A source partial, without comments.
const partial = (file) => stripComments(readFileSync(join(root, file), 'utf8'));
const tokens = (body) => [...body.matchAll(/(--composure-[\w-]+)\s*:/g)].map((m) => m[1]).sort();

const presetCss = readFileSync(join(root, 'src/35-presets.css'), 'utf8');
const presetRules = rules(presetCss).filter((r) => /\.composure-(editorial|technical|portfolio)\b/.test(r.selector));
// Split a selector list at top-level commas only (selectors nest :is() in :where()).
const parts = (selector) => {
  const out = [''];
  let depth = 0;
  for (const ch of selector) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) out.push('');
    else out[out.length - 1] += ch;
  }
  return out.map((p) => p.trim());
};
const isEditorial = (selector) => selector.includes('.composure-editorial');
const isPortfolio = (selector) => selector.includes('.composure-portfolio');
const wrapperParts = (selector) => parts(selector).filter((p) => !/^body\b/.test(p));
const WIDTH_DEFAULT_PART = /^body\.composure-width-(everyday|editorial|technical|portfolio)-(standard|wide|full)$/;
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

test('Everyday headings are plain: no rule or fill on H1-H3, in the text font', () => {
  const v = (t) => value(everydayRule.body, t);
  for (const t of ['--composure-h1-rule', '--composure-h2-rule', '--composure-h3-rule']) assert.equal(v(t), 'none', t);
  assert.equal(v('--composure-h2-fill'), 'transparent');
  assert.equal(v('--composure-note-heading-font'), 'var(--font-text)');
});

// The Heading font setting (--composure-heading-font) reaches headings only
// through each style's --composure-note-heading-font, which Everyday sets to
// the text font and Editorial and Portfolio to the serif (COM-95, COM-96):
// one mechanism, no per-element exceptions. H3 reads --composure-h3-font,
// the heading font in every style but Editorial, whose H3 is a label in the
// text font.
test('headings take the note style heading font; only Technical reads the Heading font setting', () => {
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
  assert.deepEqual(readers.map((r) => r.selector), presetRules.filter((r) => r.selector.includes('.composure-technical')).map((r) => r.selector), 'blocks that read the Heading font');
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

// No vault default note style (removed in COM-92). Composure Companion may
// still put an old composure-default-* class on body from its stored data;
// no rule may match it. A default width class sits on body alone, never in a
// selector that reaches a note wrapper, so a wrapper's explicit class wins.
test('no rule names a default note style class, and width defaults stay on body', () => {
  for (const { selector } of rules(build())) {
    assert.doesNotMatch(selector, /composure-default-/, `default note style class: ${selector}`);
    for (const part of parts(selector)) {
      if (part.includes('composure-width-')) assert.match(part, WIDTH_DEFAULT_PART, `default width class beyond body: ${part}`);
    }
  }
  for (const { selector } of presetRules) assert.ok(!parts(selector).includes('body'), `a preset block selects body: ${selector}`);
});

// Heading treatments (settings) apply to every presentation, so they
// may reach note wrappers, but only with heading tokens of their own level.
test('heading treatment classes set only their own heading tokens on note wrappers', () => {
  const treatments = rules(build()).filter((r) => /body\.composure-h[1-6]-/.test(r.selector) && tokens(r.body).length > 0);
  assert.ok(treatments.length >= 12, 'treatments for H1-H3');
  for (const { selector, body } of treatments) {
    const level = selector.match(/body\.composure-h([1-6])-/)[1];
    assert.match(selector, /^body\.composure-h[1-3]-[\w-]+ :where\(\.markdown-preview-view, \.markdown-source-view\)$/);
    for (const t of tokens(body)) assert.match(t, new RegExp(`^--composure-h${level}-`), `${selector} sets ${t}`);
  }
});

// Widths (COM-21, COM-88): one class block per width in priority order
// Standard < Wider < Full, after the presentations, the class only inside
// :where() on wrappers that skip nested notes, the same tokens in every
// block. A note without a width class takes its presentation's default:
// every presentation sets the width from its own token, which body sets
// (Technical Wider, the others Standard) and a setting class redefines on
// body alone, one class per presentation and width.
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
    const p = PRESETS.find((name) => selector.includes(`.composure-${name})`)) ?? 'everyday';
    assert.equal(value(body, '--composure-note-width'), `var(--composure-${p}-width)`);
    assert.equal(value(body, '--composure-note-standard-width'), STANDARD[p]);
    assert.equal(value(body, '--composure-width-scaled'), `var(--composure-${p}-width-scaled)`);
  }
});

test('each presentation has a default width class for every width; plain body has the shipped default', () => {
  const defaults = rules(presetCss).filter((r) => /body\.composure-width-/.test(r.selector));
  for (const p of Object.keys(DEFAULT_WIDTHS)) {
    for (const w of WIDTHS) {
      const rule = defaults.find((r) => parts(r.selector).includes(`body.composure-width-${p}-${w}`));
      assert.ok(rule, `no class for ${p} ${w}`);
      assert.deepEqual(tokens(rule.body), [`--composure-${p}-width`, `--composure-${p}-width-scaled`].sort());
      assert.equal(value(rule.body, `--composure-${p}-width`), widthValue(p, w));
      assert.equal(value(rule.body, `--composure-${p}-width-scaled`), w === 'full' ? '0' : '1');
      assert.equal(parts(rule.selector).includes('body'), w === DEFAULT_WIDTHS[p], `plain body and ${p} ${w}`);
      assert.ok(parts(rule.selector).every((part) => /^body(\.composure-width-[\w-]+)?$/.test(part)), `beyond body: ${rule.selector}`);
    }
  }
});

// Ruled title (COM-86): the page title draws the H1 rule where the heading
// has one, and a 1px strong rule where it has none (Everyday, Technical,
// Portfolio, and the Plain, Shaded band and Left border treatments), so the
// setting always shows a rule. Every block that sets the H1 rule sets the
// title's. Editorial's title has a short rule of its own (COM-95), so it
// sets no title rule and Ruled title adds nothing there; every Heading 1
// treatment removes the short rule.
const FALLBACK = { rule: '1px solid var(--composure-rule-strong)', gap: '0.28em' };
const NO_TITLE_RULE = { rule: 'none', gap: '0em' };

test('every block that sets the H1 rule gives the title a rule: its own short rule, the H1 rule or the 1px fallback', () => {
  const blocks = rules(build()).filter((r) => value(r.body, '--composure-h1-rule') !== undefined);
  assert.ok(blocks.length >= 8, 'Everyday, three presets and four H1 treatments');
  for (const { selector, body } of blocks) {
    const h1 = { rule: value(body, '--composure-h1-rule'), gap: value(body, '--composure-h1-rule-gap') };
    const title = { rule: value(body, '--composure-h1-title-rule'), gap: value(body, '--composure-h1-title-rule-gap') };
    const mark = value(body, '--composure-h1-title-mark-width');
    assert.ok(mark !== undefined, `no short rule token in ${selector}`);
    const editorial = isEditorial(selector);
    assert.equal(mark, editorial ? '2.2em' : '0px', `short title rule in ${selector}`);
    assert.deepEqual(title, mark !== '0px' ? NO_TITLE_RULE : h1.rule === 'none' ? FALLBACK : h1, `title rule in ${selector}`);
  }
});

test('Ruled title draws the title rule tokens, on screen and in the PDF export, below any short rule', () => {
  const ruled = rules(build()).filter((r) => r.selector.includes('body.composure-title-ruled'));
  assert.equal(ruled.length, 2, 'one rule for the views, one for print');
  const room = ['--composure-title-mark-room', '--composure-mark-room']; // the views' title, the printed title
  for (const [i, { body }] of ruled.entries()) {
    assert.equal(value(body, 'border-bottom'), 'var(--composure-h1-title-rule)');
    assert.equal(value(body, 'padding-bottom'), `calc(var(--composure-h1-title-rule-gap) + var(${room[i]}))`);
  }
});

// Heading treatments replace a level's complete token set (COM-9), so each
// treatment of a level sets the same tokens. The treatments are the options
// of each level's setting in the contract (all but Note style default), so
// a new one is checked without listing it here. Rule above (COM-93): a rule
// over the heading, between the section gap and its text, drawn by the same
// rules in both views as Technical's own H2. Every other treatment removes
// it, so a Technical H2 set to Shaded band has no rule.
const contract = JSON.parse(readFileSync(join(root, 'settings-contract.json'), 'utf8'));
const LEVELS = [1, 2, 3];
const treatmentsOf = (level) =>
  contract.sections.flatMap((s) => s.settings).find((s) => s.id === `composure-h${level}-treatment`)
    .options.map((o) => o.value).filter((v) => v !== `composure-h${level}-preset`);
const treatmentRule = (cls) =>
  rules(build()).find((r) => r.selector === `body.${cls} :where(.markdown-preview-view, .markdown-source-view)`);
const ABOVE = ['width', 'color', 'gap'].map((k) => `rule-above-${k}`);
const above = (body, level) => Object.fromEntries(ABOVE.map((k) => [k, value(body, `--composure-h${level}-${k}`)]));
const NO_RULE_ABOVE = { 'rule-above-width': '0px', 'rule-above-color': 'currentcolor', 'rule-above-gap': '0em' };
const ruleAbove = (width, color) => ({ 'rule-above-width': width, 'rule-above-color': color, 'rule-above-gap': '0.4em' });
const RULE_ABOVE = { 1: ruleAbove('2px', 'var(--composure-ink)'), 2: ruleAbove('2px', 'var(--composure-ink)'), 3: ruleAbove('1px', 'var(--composure-rule)') };

test('every treatment of a level sets the same complete set of tokens', () => {
  for (const level of LEVELS) {
    const names = treatmentsOf(level);
    assert.ok(names.includes(`composure-h${level}-rule-above`), `H${level} has Rule above`);
    const sets = names.map((cls) => {
      const rule = treatmentRule(cls);
      assert.ok(rule, `no token set for ${cls}`);
      return tokens(rule.body).filter((t) => t !== `--composure-h${level}-edge-color`);
    });
    for (const [i, set] of sets.entries()) assert.deepEqual(set, sets[0], `${names[i]} sets other tokens than ${names[0]}`);
    for (const k of ABOVE) assert.ok(sets[0].includes(`--composure-h${level}-${k}`), `H${level} treatments leave ${k}`);
  }
});

test('Rule above draws 2px of ink over H1 and H2 and the decorative 1px rule over H3; the others remove it', () => {
  for (const level of LEVELS) {
    for (const cls of treatmentsOf(level)) {
      const got = above(treatmentRule(cls).body, level);
      assert.deepEqual(got, cls.endsWith('-rule-above') ? RULE_ABOVE[level] : NO_RULE_ABOVE, cls);
    }
    const body = treatmentRule(`composure-h${level}-rule-above`).body;
    assert.equal(value(body, `--composure-h${level}-rule`), 'none', `H${level} Rule above has no rule below`);
    assert.equal(value(body, `--composure-h${level}-fill`), 'transparent');
  }
});

// Live Preview paints H1 and H3 only for the treatments its rules name
// (50-editor.css; H2 is always painted), so a new treatment left out there
// would show in Reading View alone (COM-102). A treatment paints a band or
// a rule above when its own tokens say so, and a start rule when it has an
// edge width.
test('Live Preview names every H1 and H3 treatment that paints', () => {
  const editor = rules(partial('src/50-editor.css'));
  const named = (match) => editor.filter((r) => match(r.body)).flatMap((r) => parts(r.selector));
  const paint = named((body) => body.includes('var(--composure-above-color)') && body.includes('background-image'));
  const edge = named((body) => body.includes('border-image-source') && body.includes('var(--composure-edge-color)'));
  assert.ok(paint.length > 0 && edge.length > 0, 'both rules found');
  for (const level of [1, 3]) {
    const has = (list, cls) => list.includes(`body.${cls} .cm-s-obsidian:where(.is-live-preview) .cm-line.HyperMD-header-${level}`);
    let painted = 0;
    for (const cls of treatmentsOf(level)) {
      const { body } = treatmentRule(cls);
      const v = (k) => value(body, `--composure-h${level}-${k}`);
      const paints = v('fill') !== 'transparent' || v('rule-above-width') !== '0px';
      const edged = !/^0(px)?$/.test(v('edge-width'));
      assert.equal(has(paint, cls), paints, `${cls} in the paint rule`);
      assert.equal(has(edge, cls), edged, `${cls} in the start rule`);
      painted += paints + edged;
    }
    assert.ok(painted >= 3, `H${level} has band, rule above and left border`);
  }
});

// A heading token that a note style uses is set in every style block (or
// worked out from those on the view, 30-typography.css) and read without a
// fallback; one only a treatment sets (the H1 and H3 rule
// above, fill and padding, every start rule) is set in no style block and
// read with the note style's look as its fallback. Either way every view
// reads a defined value, and a style that starts using a treatment token
// moves it into every block (Everyday and every preset set the same set).
test('heading tokens are set by every note style or read with a fallback, never neither', () => {
  // Tokens worked out from the style's on the view (30-typography.css) count as set.
  const typography = rules(partial('src/30-typography.css'));
  const derived = typography.filter((r) => r.selector === ':where(.markdown-preview-view, .markdown-source-view)').flatMap((r) => tokens(r.body));
  const styleTokens = new Set([...tokens(everydayRule.body), ...derived]);
  const adapters = ['src/40-reading-view.css', 'src/50-editor.css']
    .map(partial).join('\n');
  const reads = [...adapters.matchAll(/var\((--composure-h[1-3]-[\w-]+)\s*(,)?/g)];
  assert.ok(reads.length > 20, 'the adapters read heading tokens');
  for (const [, token, comma] of reads) {
    if (comma) assert.ok(!styleTokens.has(token), `${token} is set by every note style but read with a fallback`);
    else assert.ok(styleTokens.has(token), `${token} is read without a fallback but not set by the note styles`);
  }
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

test("Technical's H2 is the Rule above treatment; no other style rules or shades a heading", () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const technical = selector.includes('.composure-technical');
    assert.deepEqual(above(body, 2), technical ? RULE_ABOVE[2] : NO_RULE_ABOVE, `H2 rule above in ${selector}`);
    assert.equal(value(body, '--composure-h2-fill'), 'transparent', `H2 band in ${selector}`);
  }
  const technical = presetRules.find((r) => r.selector.includes('.composure-technical')).body;
  for (const level of LEVELS) assert.equal(value(technical, `--composure-h${level}-rule`), 'none', `Technical H${level} rule below`);
});

// Tables (COM-93): centred in every style but Technical, whose tables sit
// at the start with the text, through a style token; the Table alignment
// setting (Left) and composure-table-center still follow it in that order.
test('tables sit at the start in Technical and centred elsewhere', () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    assert.equal(value(body, '--composure-table-margin'), selector.includes('.composure-technical') ? '0' : 'auto', selector);
  }
  const css = partial('src/62-tables.css');
  const margins = rules(css).filter((r) => /margin-inline\s*:/.test(r.body)).map((r) => [r.selector.split(',')[0].trim(), value(r.body, 'margin-inline')]);
  assert.deepEqual(margins.map(([, v]) => v), ['var(--composure-table-margin)', '0', 'auto'], 'default, Left setting, centred class, in that order');
  assert.match(margins[1][0], /^body\.composure-tables-start /);
  assert.match(margins[2][0], /^\.composure-table-center:is/);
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

test("Editorial's title and opening H1 are centred, H3 is a capital label and no heading is ruled; the short rule's room is worked out once", () => {
  for (const { selector, body } of [everydayRule, ...presetRules]) {
    const editorial = isEditorial(selector);
    assert.equal(value(body, '--composure-h1-align'), editorial || isPortfolio(selector) ? 'center' : 'start', selector);
    assert.equal(value(body, '--composure-h3-transform'), editorial ? 'uppercase' : 'none', selector);
  }
  for (const [k, v] of [['h1-weight', '400'], ['h2-weight', '400'], ['h3-weight', '700'], ['h2-size', '1.75em'], ['h3-size', '0.8125em'], ['h3-tracking', '0.09em']]) {
    assert.equal(value(editorialRule.body, `--composure-${k}`), v, `Editorial ${k}`);
  }
  for (const level of LEVELS) {
    assert.equal(value(editorialRule.body, `--composure-h${level}-rule`), 'none', `Editorial H${level} has no full-width rule`);
  }
  // The short rule's room (its gap and 1px, or nothing when 0px wide) is
  // worked out once for the title and once for an opening H1, on the view;
  // the views and print read those tokens. (The short rule's width in every
  // style and treatment is checked with the title rule, above.)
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
