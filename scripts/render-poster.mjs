#!/usr/bin/env node
// Renders the listing posters in docs/media/poster/ to PNG with a local headless Chromium.
// Usage: node scripts/render-poster.mjs [poster-name ...]
// Output: docs/media/poster/out/<name>.png (512 x 288) and <name>@2x.png (1024 x 576).
// The browser is CHROME, or the newest Playwright headless shell in ~/Library/Caches/ms-playwright.
// Offline: the posters load only local files.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dir = resolve(import.meta.dirname, "..", "docs", "media", "poster");
const out = join(dir, "out");

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const cache = join(homedir(), "Library", "Caches", "ms-playwright");
  if (existsSync(cache)) {
    const shells = readdirSync(cache).filter((d) => d.startsWith("chromium_headless_shell-")).sort().reverse();
    for (const s of shells) {
      for (const sub of readdirSync(join(cache, s))) {
        const bin = join(cache, s, sub, "chrome-headless-shell");
        if (existsSync(bin)) return bin;
      }
    }
  }
  throw new Error("No headless Chromium found: set CHROME to a Chrome or chrome-headless-shell binary.");
}

const chrome = findChrome();
const names = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync(dir).filter((f) => /^poster-.*\.html$/.test(f)).map((f) => f.replace(/\.html$/, ""));
mkdirSync(out, { recursive: true });
for (const name of names) {
  const url = pathToFileURL(join(dir, `${name}.html`)).href;
  for (const [scale, suffix] of [[1, ""], [2, "@2x"]]) {
    execFileSync(chrome, [
      "--headless", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
      `--force-device-scale-factor=${scale}`, "--window-size=512,288", "--virtual-time-budget=3000",
      `--screenshot=${join(out, `${name}${suffix}.png`)}`, url,
    ], { stdio: "ignore" });
  }
  console.log(`Rendered ${name}`);
}
