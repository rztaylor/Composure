// Bold and italic in running text (COM-130): the text steps back from the
// ink, and bold and italic stand in front of it by brightness, not by hue.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readSource, readPalette, paletteSources, PALETTES, MODES, contrast } from '../scripts/contrast.mjs';
import { stripComments } from './css.mjs';

for (const pal of PALETTES) for (const mode of MODES) {
  test(`${pal} ${mode}: bold stands out most, then italic, then the ink, over quieter text`, () => {
    const p = readPalette(paletteSources(pal).tokens, mode, pal);
    const on = (name) => {
      assert.ok(p[name], `--composure-${name} missing`);
      return contrast(p[name], p.paper);
    };
    assert.ok(on('strong') > on('emphasis'), 'bold over italic');
    assert.ok(on('emphasis') >= on('ink'), 'italic never under the ink');
    assert.ok(on('ink') > on('text'), 'the ink over running text');
    assert.ok(on('text') > on('muted'), 'running text over muted text');
  });
}

test('the quieter text and its emphasis are set on the note, not on the interface', () => {
  const typography = stripComments(readSource('30-typography.css'));
  const wrapper = typography.match(/:where\(\.markdown-preview-view, \.markdown-source-view\) \{([^}]*)\}/)[1];
  assert.match(wrapper, /--text-normal:\s*var\(--composure-text\);/);
  assert.match(wrapper, /--bold-color:\s*var\(--composure-strong\);/);
  assert.match(wrapper, /--italic-color:\s*var\(--composure-emphasis\);/);
  assert.match(stripComments(readSource('20-palette.css')), /--text-normal:\s*var\(--composure-ink\);/);
});

// Measured in Obsidian 1.16.2: without these, Live Preview keeps the ink for
// its text and for bold and italic in quotations.
test('Live Preview takes the quieter text and the emphasis in quotations', () => {
  const typography = stripComments(readSource('30-typography.css'));
  assert.match(typography, /:where\(\.markdown-source-view\) \{\s*color: var\(--text-normal\);/);
  assert.match(typography, /\.cm-quote\.cm-strong\) \{\s*--blockquote-color: var\(--bold-color\);/);
  assert.match(typography, /\.cm-quote\.cm-em\) \{\s*--blockquote-color: var\(--italic-color\);/);
});
