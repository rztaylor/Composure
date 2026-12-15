import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isPrerelease, isVersion, versionProblems, withReleasedSection, withVersion } from '../scripts/version.mjs';
import { releaseNotes } from '../scripts/release-notes.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => readFileSync(join(root, name), 'utf8');

const changelog = [
  '# Changelog',
  '',
  '## [Unreleased]',
  '',
  '### Added',
  '',
  '- Something new.',
  '',
  '## [1.0.0] - 2027-01-05',
  '',
  '### Added',
  '',
  '- The first release.',
  '',
  '## [0.9.0] - 2026-12-20',
  '',
  '- Older.',
  '',
  '[1.0.0]: https://example.invalid/1.0.0',
  '',
].join('\n');

test('manifest.json and package.json carry the same version', () => {
  assert.deepEqual(
    versionProblems({
      manifest: JSON.parse(read('manifest.json')).version,
      pkg: JSON.parse(read('package.json')).version,
    }),
    [],
  );
});

test('versions are x.y.z, optionally with a pre-release part', () => {
  for (const good of ['1.0.0', '0.1.0', '10.20.30', '1.0.0-rc.1', '1.0.0-beta']) assert.ok(isVersion(good), good);
  for (const bad of ['v1.0.0', '1.0', '1.0.0.0', '1.0.0-', '1.0.0+build', '']) assert.ok(!isVersion(bad), bad);
  assert.ok(isPrerelease('1.0.0-rc.1'));
  assert.ok(!isPrerelease('1.0.0'));
});

test('a tag must equal the manifest version, with no v prefix', () => {
  assert.deepEqual(versionProblems({ manifest: '1.0.0', pkg: '1.0.0', tag: '1.0.0' }), []);
  assert.deepEqual(versionProblems({ manifest: '1.0.0-rc.1', pkg: '1.0.0-rc.1', tag: '1.0.0-rc.1' }), []);
  assert.match(versionProblems({ manifest: '1.0.0', pkg: '1.0.0', tag: '1.0.1' }).join('\n'), /does not match/);
  assert.match(versionProblems({ manifest: '1.0.0', pkg: '1.0.0', tag: 'v1.0.0' }).join('\n'), /v prefix/);
  assert.match(versionProblems({ manifest: '1.0.0', pkg: '0.9.0' }).join('\n'), /package\.json is 0\.9\.0/);
});

test('setting a version changes only the version field', () => {
  const manifest = read('manifest.json');
  const bumped = withVersion(manifest, '9.9.9');
  assert.equal(JSON.parse(bumped).version, '9.9.9');
  assert.deepEqual({ ...JSON.parse(bumped), version: 0 }, { ...JSON.parse(manifest), version: 0 });
  assert.equal(withVersion(bumped, JSON.parse(manifest).version), manifest);
});

test('a stable version dates the Unreleased entries and leaves an empty Unreleased', () => {
  const released = withReleasedSection(changelog, '1.1.0', '2027-02-01');
  assert.match(released, /## \[Unreleased\]\n\n## \[1\.1\.0\] - 2027-02-01\n\n### Added\n\n- Something new\./);
  assert.equal(releaseNotes(released, '1.1.0'), '### Added\n\n- Something new.');
  assert.throws(() => withReleasedSection(changelog, '1.0.0', '2027-02-01'), /already has a section/);
});

test('release notes are the version\'s changelog section', () => {
  assert.equal(releaseNotes(changelog, '1.0.0'), '### Added\n\n- The first release.');
  assert.equal(releaseNotes(changelog, '0.9.0'), '- Older.', 'link definitions are left out');
});

test('a pre-release takes the Unreleased section; a stable version needs its own', () => {
  assert.equal(releaseNotes(changelog, '1.1.0-rc.1'), '### Added\n\n- Something new.');
  assert.throws(() => releaseNotes(changelog, '1.1.0'), /no section for 1\.1\.0/);
  assert.throws(() => releaseNotes(changelog, 'v1.0.0'), /not x\.y\.z/);
});
