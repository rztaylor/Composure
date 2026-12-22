#!/usr/bin/env node
// Renders the README slides in docs/media/deck/ (NN-name.html) to JPEG with a local headless
// Chromium. Usage: node scripts/render-deck.mjs [name-part ...]
// Output: docs/media/deck/<NN-name>.jpg, 2000 px wide (a 1280 x 760 canvas drawn at 2x).
// The browser is CHROME, or the newest Playwright headless shell in ~/Library/Caches/ms-playwright.
// Offline: the slides load only local files. macOS (uses sips). Run scripts/capture-deck.mjs first:
// docs/media/deck/captures/ is not kept in git.
import { run } from "./run.mjs";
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
// The README slides, and the community listing's pictures, which are drawn from the same captures.
// The directory takes 1200 x 800; the README shows the listing's style pictures from the @2x files.
const sets = [
  { dir, width: 1280, height: 760, sizes: [["", 2000]] },
  { dir: resolve(dir, "..", "listing"), width: 1200, height: 800, sizes: [["", 1200], ["@2x", 2400]] },
];
const tmp = mkdtempSync(join(tmpdir(), "composure-deck-"));
for (const set of sets) {
  const names = readdirSync(set.dir).filter((f) => /^\d\d-.*\.html$/.test(f)).map((f) => f.replace(/\.html$/, ""))
    .filter((n) => !parts.length || parts.some((p) => n.includes(p)));
  for (const name of names) {
    const png = join(tmp, `${name}.png`);
    run(chrome, [
      "--headless", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
      "--force-device-scale-factor=2", `--window-size=${set.width},${set.height}`, "--virtual-time-budget=4000",
      `--screenshot=${png}`, pathToFileURL(join(set.dir, `${name}.html`)).href,
    ], { stdio: "ignore" });
    for (const [suffix, size] of set.sizes) {
      run("sips", ["-Z", String(size), "-s", "format", "jpeg", "-s", "formatOptions", "84", png, "--out", join(set.dir, `${name}${suffix}.jpg`)], { stdio: "ignore" });
    }
    console.log(`Rendered ${name}`);
  }
}
// The directory's screenshot.png (512 x 288, in the repository root) is the listing's first
// picture drawn at 16:9 (COM-121): the slide widens itself on a canvas this wide.
if (!parts.length || parts.some((p) => "screenshot".includes(p) || "01-features".includes(p))) {
  const png = join(tmp, "screenshot.png");
  run(chrome, [
    "--headless", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=2", "--window-size=1422,800", "--virtual-time-budget=4000",
    `--screenshot=${png}`, pathToFileURL(resolve(dir, "..", "listing", "01-features.html")).href,
  ], { stdio: "ignore" });
  run("sips", ["-z", "288", "512", "-s", "format", "png", png, "--out", resolve(dir, "..", "..", "..", "screenshot.png")], { stdio: "ignore" });
  console.log("Rendered screenshot.png");
}
rmSync(tmp, { recursive: true, force: true });
