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

// COM-49: Patchwork stretches a height-capped gallery row across the full
// width, so a wider canvas crops short rows heavily (Patchwork PAT-193).
// Galleries stay at the text width; collages keep the Portfolio canvas.
test('Patchwork galleries are not widened onto the Portfolio canvas; collages are', () => {
  const all = rules(build());
  const widening = all.filter((r) => /--composure-breakout\s*:/.test(r.body) && /width\s*:\s*var\(--composure-breakout\)/.test(r.body));
  for (const r of widening) assert.doesNotMatch(r.selector, /patchwork-gallery/, `gallery widened: ${r.selector}`);
  assert.ok(widening.some((r) => /patchwork-collage-callout/.test(r.selector) && /markdown-preview-sizer/.test(r.selector)), 'Reading View collage keeps the canvas');
  assert.ok(widening.some((r) => /patchwork-collage-callout/.test(r.selector) && /cm-content/.test(r.selector)), 'Live Preview collage keeps the canvas');
});
