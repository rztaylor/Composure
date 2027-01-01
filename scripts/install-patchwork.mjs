#!/usr/bin/env node
// Installs the latest Patchwork release into the test vault, so the demos and
// Patchwork fixtures are checked against the plugin users actually get.
//
//   make install-patchwork                       -> composure-test-vault/
//   node scripts/install-patchwork.mjs <vault>   -> another test vault (never a real one)
//
// Downloads main.js, manifest.json and styles.css from the latest GitHub
// release of rztaylor/Patchwork and checks each against the SHA-256 digest
// GitHub publishes for the asset. Nothing is written unless all three match.
// Only those three files are written; the plugin's settings (data.json) are
// left alone. Needs the network, so it is not part of build, vault or test.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'rztaylor/Patchwork';
const FILES = ['main.js', 'manifest.json', 'styles.css'];

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const vault = resolve(process.argv[2] ?? join(root, 'composure-test-vault'));
if (!existsSync(join(vault, '.obsidian'))) {
  console.error(`Not an Obsidian vault (no .obsidian folder): ${vault}`);
  process.exit(1);
}
const dest = join(vault, '.obsidian', 'plugins', 'patchwork');

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

async function get(url, accept) {
  const res = await fetch(url, { headers: { Accept: accept, 'User-Agent': 'composure-install-patchwork' } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
}

const release = await (await get(`https://api.github.com/repos/${REPO}/releases/latest`, 'application/vnd.github+json')).json();
const version = release.tag_name;

const assets = new Map(release.assets.map((a) => [a.name, a]));
const missing = FILES.filter((f) => !assets.has(f) || !/^sha256:[0-9a-f]{64}$/.test(assets.get(f).digest ?? ''));
if (missing.length) {
  console.error(`Release ${version} lacks ${missing.join(', ')} or their SHA-256 digests; nothing installed.`);
  process.exit(1);
}
const expected = Object.fromEntries(FILES.map((f) => [f, assets.get(f).digest.slice('sha256:'.length)]));

// Already current: every file on disk matches the release.
if (FILES.every((f) => existsSync(join(dest, f)) && sha256(readFileSync(join(dest, f))) === expected[f])) {
  console.log(`Patchwork ${version} is already installed in ${dest}; nothing changed.`);
  process.exit(0);
}

const downloaded = {};
for (const f of FILES) {
  const buf = Buffer.from(await (await get(assets.get(f).browser_download_url, 'application/octet-stream')).arrayBuffer());
  const got = sha256(buf);
  if (got !== expected[f]) {
    console.error(`${f} from release ${version} does not match its published digest (expected ${expected[f]}, got ${got}); nothing installed.`);
    process.exit(1);
  }
  downloaded[f] = buf;
}

const manifest = JSON.parse(downloaded['manifest.json']);
if (manifest.id !== 'patchwork') {
  console.error(`Unexpected plugin id "${manifest.id}" in release ${version}; nothing installed.`);
  process.exit(1);
}

let previous = null;
try { previous = JSON.parse(readFileSync(join(dest, 'manifest.json'))).version; } catch { /* not installed yet */ }

mkdirSync(dest, { recursive: true });
for (const f of FILES) {
  writeFileSync(join(dest, `${f}.tmp`), downloaded[f]);
}
for (const f of FILES) renameSync(join(dest, `${f}.tmp`), join(dest, f));

console.log(`Installed Patchwork ${manifest.version}${previous ? ` (was ${previous})` : ''} into ${dest}.`);
console.log('Reload Obsidian, or turn Patchwork off and on in Community plugins, to use it. Settings were kept.');
