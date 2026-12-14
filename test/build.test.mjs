import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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

test('the embedded font carries its full licence text', () => {
  const css = build();
  const ofl = readFileSync(join(root, 'src/fonts/OFL.txt'), 'utf8').replace(/\r\n/g, '\n').trimEnd();
  for (const line of ofl.split('\n').filter(Boolean)) {
    assert.ok(css.includes(` * ${line}\n`), `theme.css lacks the OFL line: ${line}`);
  }
  assert.doesNotMatch(css, /@licence-text/, 'every licence placeholder is replaced');
});
