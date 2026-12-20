import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../scripts/build.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

test('the build is deterministic', () => {
  assert.equal(build(), build());
});

test('the committed theme.css matches the sources', () => {
  assert.equal(readFileSync(join(root, 'theme.css'), 'utf8'), build());
});

test('the theme loads nothing from the network', () => {
  const css = build();
  assert.doesNotMatch(css, /@import/i, 'no @import');
  const urls = [...css.matchAll(/url\(\s*["']?([^"')]+)/g)].map((m) => m[1]);
  for (const url of urls) {
    assert.match(url, /^data:/, `url() must be an inline data URI, found: ${url.slice(0, 60)}`);
  }
});

test('the manifest names the theme and a version', () => {
  const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'));
  assert.equal(manifest.name, 'Composure');
  assert.match(manifest.version, /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/);
  assert.match(manifest.minAppVersion, /^\d+\.\d+\.\d+$/);
});

// Every embedded font names its licence with a ` * @licence-text <file>` line
// in its notice; the build replaces it with the whole text (SIL OFL 1.1 asks
// that the licence travel with every copy, and theme.css is the release).
test('each embedded font carries its full licence text', () => {
  const css = build();
  const sources = readdirSync(join(root, 'src')).filter((n) => n.endsWith('.css'))
    .map((n) => readFileSync(join(root, 'src', n), 'utf8')).join('\n');
  const licences = [...sources.matchAll(/^ \* @licence-text (\S+)$/gm)].map((m) => m[1]);
  assert.deepEqual(licences.sort(), ['fonts/OFL.txt', 'fonts/SourceSerif4-OFL.txt']);
  for (const rel of licences) {
    const text = readFileSync(join(root, 'src', rel), 'utf8').replace(/\r\n/g, '\n').trimEnd();
    for (const line of text.split('\n').filter(Boolean)) {
      assert.ok(css.includes(` * ${line}\n`), `theme.css lacks the ${rel} line: ${line}`);
    }
  }
  assert.doesNotMatch(css, /@licence-text/, 'every licence placeholder is replaced');
});

test('every embedded face has a renamed Composure family and inline data', () => {
  const css = build();
  const faces = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]);
  assert.ok(faces.length >= 4);
  for (const face of faces) {
    assert.match(face, /font-family:\s*"Composure [^"]+"/, 'a family name that cannot shadow an installed copy');
    assert.match(face, /src:\s*url\("data:font\/woff2;base64,/);
  }
});
