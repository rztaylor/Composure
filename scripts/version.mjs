// Sets or checks the theme's version.
//
//   node scripts/version.mjs 1.0.0          set manifest.json and package.json, rebuild
//                                           theme.css, and date the changelog's Unreleased section
//   node scripts/version.mjs 1.0.0-rc.1     set both files and rebuild theme.css; the changelog is left alone
//   node scripts/version.mjs --check        the two files agree
//   node scripts/version.mjs --check 1.0.0  ... and equal this tag
//
// The git tag equals the manifest version exactly, with no "v" prefix.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const VERSION = /^\d+\.\d+\.\d+(-[0-9A-Za-z-]+(\.[0-9A-Za-z-]+)*)?$/;

export function isVersion(text) {
  return VERSION.test(text);
}

export function isPrerelease(version) {
  return isVersion(version) && version.includes('-');
}

// Problems that stop a release; an empty list means the versions are in step.
export function versionProblems({ manifest, pkg, tag }) {
  const problems = [];
  if (!isVersion(manifest)) problems.push(`manifest.json version "${manifest}" is not x.y.z or x.y.z-pre`);
  if (manifest !== pkg) problems.push(`manifest.json is ${manifest} but package.json is ${pkg}`);
  if (tag !== undefined) {
    if (/^v\d/.test(tag)) problems.push(`tag "${tag}" has a v prefix; tags are the bare version`);
    else if (!isVersion(tag)) problems.push(`tag "${tag}" is not x.y.z or x.y.z-pre`);
    if (tag !== manifest) problems.push(`tag ${tag} does not match manifest.json ${manifest}`);
  }
  return problems;
}

// Returns `text` with the version of a JSON file replaced, keeping the rest of
// the file byte for byte.
export function withVersion(text, version) {
  const pattern = /("version"\s*:\s*")[^"]*(")/;
  if (!pattern.test(text)) throw new Error('no "version" field found');
  return text.replace(pattern, `$1${version}$2`);
}

// Returns the changelog with the Unreleased entries moved under a dated
// heading for `version`, and an empty Unreleased section left above it.
export function withReleasedSection(changelog, version, date) {
  if (new RegExp(`^## \\[${version.replaceAll('.', '\\.')}\\]`, 'm').test(changelog)) {
    throw new Error(`the changelog already has a section for ${version}`);
  }
  const heading = /^## \[Unreleased\][^\n]*\n/m;
  if (!heading.test(changelog)) throw new Error('the changelog has no [Unreleased] section');
  return changelog.replace(heading, `## [Unreleased]\n\n## [${version}] - ${date}\n`);
}

function read(name) {
  return readFileSync(join(root, name), 'utf8');
}

function main(args) {
  if (args[0] === '--check') {
    const problems = versionProblems({
      manifest: JSON.parse(read('manifest.json')).version,
      pkg: JSON.parse(read('package.json')).version,
      tag: args[1],
    });
    if (problems.length) {
      for (const problem of problems) console.error(`version: ${problem}`);
      process.exit(1);
    }
    console.log(`version: ${JSON.parse(read('manifest.json')).version}${args[1] ? ' (matches the tag)' : ''}`);
    return;
  }

  const version = args[0];
  if (!version || !isVersion(version)) {
    console.error('usage: node scripts/version.mjs <x.y.z | x.y.z-pre>   or   --check [tag]');
    process.exit(2);
  }
  // Work everything out before writing, so a failure changes nothing.
  const files = {
    'manifest.json': withVersion(read('manifest.json'), version),
    'package.json': withVersion(read('package.json'), version),
  };
  if (!isPrerelease(version)) {
    const today = new Date().toISOString().slice(0, 10);
    files['CHANGELOG.md'] = withReleasedSection(read('CHANGELOG.md'), version, today);
  }
  for (const [name, text] of Object.entries(files)) writeFileSync(join(root, name), text);
  // theme.css carries the version in its banner, so rebuild it from the new
  // manifest; otherwise `build --check` fails on the release tag (COM-38).
  writeFileSync(join(root, 'theme.css'), build());
  console.log(`version: set ${version} in ${Object.keys(files).join(', ')}, and rebuilt theme.css`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`version: ${error.message}`);
    process.exit(1);
  }
}
