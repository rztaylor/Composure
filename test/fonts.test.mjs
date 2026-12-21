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
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';
import { root, builtCss, partial, rules, value } from './css.mjs';

const css = builtCss();
const faces = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]);
const declarations = (selector, prop) =>
  rules(css)
    .filter((r) => r.selector.split(',').map((s) => s.trim()).includes(selector))
    .map((r) => value(r.body, prop)?.replace(/\s+/g, ' '))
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

// The files themselves (COM-101). A woff2 file is a header, a table directory
// and one brotli stream of the tables in directory order (W3C WOFF2, sections
// 4 and 5), so Node can read a font's name records with no dependency.
const KNOWN_TAGS = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca'];
function nameRecords(file) {
  const data = readFileSync(file);
  assert.equal(data.toString('latin1', 0, 4), 'wOF2', `${file} is a woff2 file`);
  let at = 48;
  const base128 = () => {
    let n = 0;
    for (;;) {
      const byte = data[at++];
      n = n * 128 + (byte & 127);
      if (byte < 128) return n;
    }
  };
  let offset = 0;
  let found;
  for (let i = data.readUInt16BE(12); i > 0; i--) {
    const flags = data[at++];
    let tag = KNOWN_TAGS[flags & 63] ?? 'other';
    if ((flags & 63) === 63) { tag = data.toString('latin1', at, at + 4); at += 4; }
    let length = base128();
    // glyf and loca are stored transformed unless the version is 3, other tables when it is not 0.
    const version = flags >> 6;
    if (tag === 'glyf' || tag === 'loca' ? version !== 3 : version !== 0) length = base128();
    if (tag === 'name') found = { offset, length };
    offset += length;
  }
  assert.ok(found, `${file} has a name table`);
  const tables = brotliDecompressSync(data.subarray(at, at + data.readUInt32BE(20)));
  assert.equal(tables.length, offset, `${file}: the directory accounts for every byte`);
  const name = tables.subarray(found.offset, found.offset + found.length);
  const strings = name.readUInt16BE(4);
  return Array.from({ length: name.readUInt16BE(2) }, (_, i) => {
    const [platform, , , id, length, start] = [0, 2, 4, 6, 8, 10].map((o) => name.readUInt16BE(6 + i * 12 + o));
    const raw = Buffer.from(name.subarray(strings + start, strings + start + length));
    return { id, text: platform === 1 ? raw.toString('latin1') : raw.swap16().toString('utf16le') };
  });
}

const FONT_FILES = readdirSync(join(root, 'src/fonts')).filter((f) => !f.endsWith('.txt'));

test('every file in src/fonts is a woff2 that 10-fonts.css embeds', () => {
  const embedded = [...partial('src/10-fonts.css').matchAll(/url\("embed:fonts\/([^"]+)"\)/g)].map((m) => m[1]);
  assert.deepEqual([...FONT_FILES].sort(), embedded.sort());
});

for (const file of FONT_FILES) {
  test(`${file} names itself by its Composure family, never by the font it was made from`, () => {
    const records = nameRecords(join(root, 'src/fonts', file));
    const face = rules(partial('src/10-fonts.css').replaceAll('@font-face', 'font-face')).find((r) => r.body.includes(`embed:fonts/${file}`));
    const family = value(face.body, 'font-family').replaceAll('"', '');
    const of = (...ids) => records.filter((r) => ids.includes(r.id));
    assert.ok(of(1).length > 0, 'has a family name');
    for (const { text } of of(1)) assert.equal(text, family, 'the family the theme gives it');
    for (const { id, text } of of(3, 4, 6, 16, 21, 25)) assert.match(text, /^Composure/, `name record ${id}`);
    // The copyright (0), trademark (7) and credits (8 to 14) name the original,
    // as they should. "Source" is Source Serif 4's Reserved Font Name.
    for (const { id, text } of records.filter((r) => (r.id >= 1 && r.id <= 6) || r.id >= 15)) {
      assert.doesNotMatch(text.replace(/Composure ?Public ?Sans/g, ''), /Source|Public ?Sans/, `name record ${id}`);
    }
    assert.ok(of(0).length > 0 && of(13, 14).length > 0, 'keeps its copyright and licence records');
  });
}
