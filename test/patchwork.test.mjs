// Patchwork compatibility: the theme's general image rule keeps images whole
// (height auto), which must not reach pictures Patchwork crops into cells.
// Rendering is checked in Obsidian (Fixtures/Patchwork*.md); this guards the
// override, its specificity and its place after the general rule.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from '../scripts/build.mjs';

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const rules = (css) =>
  [...stripComments(css).matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map((m, index) => ({
    selector: m[1].trim().replace(/\s+/g, ' '),
    body: m[2],
    index,
  }));

const GENERAL = '.markdown-rendered img:not([width])';
const OVERRIDE = '.markdown-rendered :is(.patchwork-gallery, .patchwork-collage) img:not([width])';

// [ids, classes and attributes and pseudo-classes, types] for the selectors used here:
// :is() and :not() count as their most specific argument.
const specificity = (selector) => {
  let s = selector;
  let extra = 0;
  s = s.replace(/:(?:is|not)\(([^()]*)\)/g, (_, inner) => {
    extra += Math.max(...inner.split(',').map((p) => (p.match(/[.[]|:(?!:)/g) || []).length));
    return '';
  });
  const classes = (s.match(/[.[]|:(?!:)/g) || []).length + extra;
  const types = (s.match(/(?:^|[\s>+~])[a-z]+/gi) || []).length;
  return [0, classes, types];
};
const greater = (a, b) => a[1] > b[1] || (a[1] === b[1] && a[2] > b[2]);

test('Patchwork pictures fill their cells: the override sets width and height to 100%', () => {
  const all = rules(build());
  const override = all.find((r) => r.selector.split(/,\s*(?![^(]*\))/).includes(OVERRIDE));
  assert.ok(override, `missing rule: ${OVERRIDE}`);
  assert.match(override.body, /(^|;|\s)width:\s*100%/);
  assert.match(override.body, /(^|;|\s)height:\s*100%/);
  assert.match(override.body, /max-width:\s*none/);
});

test('the Patchwork override outranks the general image rule', () => {
  const all = rules(build());
  const general = all.find((r) => r.selector.split(/,\s*(?![^(]*\))/).includes(GENERAL));
  const override = all.find((r) => r.selector.split(/,\s*(?![^(]*\))/).includes(OVERRIDE));
  assert.ok(general && override);
  assert.match(general.body, /height:\s*auto/);
  assert.ok(greater(specificity(OVERRIDE), specificity(GENERAL)), 'override must be more specific');
  assert.ok(override.index > general.index, 'override must come after the general rule');
});

// COM-49: galleries and collages both use the Portfolio canvas. Patchwork
// 1.1.1 or later keeps a short gallery row barely cropped at that width
// (Patchwork PAT-193); the owner chose the canvas once that shipped.
test('Patchwork galleries and collages use the Portfolio canvas in both views', () => {
  const widening = rules(build()).filter((r) => /--composure-breakout\s*:/.test(r.body) && /width\s*:\s*var\(--composure-breakout\)/.test(r.body));
  const has = (block, view) => widening.some((r) => block.test(r.selector) && view.test(r.selector));
  assert.ok(has(/patchwork-gallery/, /markdown-preview-sizer/), 'Reading View gallery uses the canvas');
  assert.ok(has(/patchwork-gallery/, /cm-content/), 'Live Preview gallery uses the canvas');
  assert.ok(has(/patchwork-collage-callout/, /markdown-preview-sizer/), 'Reading View collage uses the canvas');
  assert.ok(has(/patchwork-collage-callout/, /cm-content/), 'Live Preview collage uses the canvas');
});
