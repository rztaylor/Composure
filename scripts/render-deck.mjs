#!/usr/bin/env node
// Renders the README slides in docs/media/deck/ (NN-name.html) to JPEG with a local headless
// Chromium. Usage: node scripts/render-deck.mjs [name-part ...]
// Output: docs/media/deck/<NN-name>.jpg, 2000 px wide (a 1280 x 760 canvas drawn at 2x).
// The browser is CHROME, or the newest Playwright headless shell in ~/Library/Caches/ms-playwright.
// Offline: the slides load only local files. macOS (uses sips). Run scripts/capture-deck.mjs first:
// docs/media/deck/captures/ is not kept in git.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dir = resolve(import.meta.dirname, "..", "docs", "media", "deck");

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

if (!existsSync(join(dir, "captures"))) throw new Error("No captures: run node scripts/capture-deck.mjs first.");
const chrome = findChrome();
const parts = process.argv.slice(2);
const names = readdirSync(dir).filter((f) => /^\d\d-.*\.html$/.test(f)).map((f) => f.replace(/\.html$/, ""))
  .filter((n) => !parts.length || parts.some((p) => n.includes(p)));
const tmp = mkdtempSync(join(tmpdir(), "composure-deck-"));
for (const name of names) {
  const png = join(tmp, `${name}.png`);
  execFileSync(chrome, [
    "--headless", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=2", "--window-size=1280,760", "--virtual-time-budget=4000",
    `--screenshot=${png}`, pathToFileURL(join(dir, `${name}.html`)).href,
  ], { stdio: "ignore" });
  execFileSync("sips", ["-Z", "2000", "-s", "format", "jpeg", "-s", "formatOptions", "84", png, "--out", join(dir, `${name}.jpg`)], { stdio: "ignore" });
  console.log(`Rendered ${name}`);
}
rmSync(tmp, { recursive: true, force: true });
