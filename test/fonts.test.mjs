// The embedded fonts (10-fonts.css). Every face is inline and renamed
// "Composure <name>", so it never shadows an installed copy (and Source
// Serif 4's subset avoids its Reserved Font Name). The serif (COM-94), Source
// Serif 4 embedded as "Composure Serif", is reached through
// --composure-serif-font: both faces cover the weights the note styles use,
// the token falls back to a system serif and then the generic serif, and a
// text font chosen in Settings > Appearance (--font-text-override) comes
// first, as it does for --composure-heading-font. Each font's licence text is
// checked in build.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from '../scripts/build.mjs';

const css = build().replace(/\/\*[\s\S]*?\*\//g, '');
const faces = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]);
const declarations = (selector, prop) =>
  [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter((m) => m[1].split(',').map((s) => s.trim()).includes(selector))
    .map((m) => m[2].match(new RegExp(`${prop}\\s*:\\s*([^;]+);`))?.[1].replace(/\s+/g, ' ').trim())
    .filter(Boolean);

test('every embedded face has a renamed Composure family and inline woff2 data', () => {
  assert.equal(faces.length, 4, 'Public Sans and Composure Serif, upright and italic');
  for (const face of faces) {
    assert.match(face, /font-family:\s*"Composure [^"]+"/, 'a family name that cannot shadow an installed copy');
    assert.match(face, /src:\s*url\("data:font\/woff2;base64,/);
  }
});

test('Composure Serif has an upright and an italic face, weights 400 to 700', () => {
  const serif = faces.filter((f) => /font-family:\s*"Composure Serif"/.test(f));
  assert.deepEqual(serif.map((f) => f.match(/font-style:\s*(\w+)/)[1]).sort(), ['italic', 'normal']);
  for (const f of serif) assert.match(f, /font-weight:\s*400 700;/);
});

test('the serif token puts the Appearance text font first, then the embedded face, then the system serif', () => {
  const [stack] = declarations('body', '--composure-serif-system');
  assert.match(stack, /^ui-serif, .*, serif$/, 'the platform serif first, the generic serif last');
  assert.deepEqual(declarations('body', '--composure-serif-font'), [
    'var(--font-text-override), "Composure Serif", var(--composure-serif-system)',
  ]);
  assert.deepEqual(declarations('body.composure-serif-font-system', '--composure-serif-font'), [
    'var(--font-text-override), var(--composure-serif-system)',
  ]);
});
