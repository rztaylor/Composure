#!/usr/bin/env node
// Captures the screenshots used by the listing posters (docs/media/poster/) from the running
// Obsidian app, through the Obsidian CLI, in composure-test-vault only. macOS (uses sips).
// Usage: node scripts/capture-poster.mjs     then: node scripts/render-poster.mjs
//
// Each capture: the note in Reading View, light or dark, Properties folded, keyboard focus cleared
// (otherwise the active pane shows a focus line). The companion plugin is disabled while capturing
// so the listing shows the theme alone; it is enabled again afterwards (the change is not saved).
// Desktop: a 1600 x 1000 window with the file explorer open. Phone: Obsidian's mobile emulation
// at 430 x 900 (not a real device). Window size, mode, sidebar and open note are restored at the end.
import { obsidian, run, screenshot, settled, showWindow } from "./run.mjs";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const out = resolve(import.meta.dirname, "..", "docs", "media", "poster", "captures");
const tmp = mkdtempSync(join(tmpdir(), "composure-poster-"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ob = (...args) => obsidian(args);
const ev = (code) => ob("eval", `code=${code}`).replace(/^=> /, "");
const disableCompanion = () =>
  ev(`!!app.plugins.plugins['composure-companion'] ? app.plugins.disablePlugin('composure-companion').then(() => 'off') : 'none'`);

const desktop = [
  ["sc-havana", "Showcase/Havana in colour.md"],
  ["sc-release", "Showcase/Release checklist.md"],
  ["sc-rome", "Showcase/Rome at first light.md"],
];
const phone = [
  ["ph-rome-dark", "Showcase/Rome at first light.md", true],
  ["ph-release-light", "Showcase/Release checklist.md", false],
];

// Desktop shots are taken at two pixels per point on any display (`scale`, see run.mjs).
async function shot(name, file, dark, { w, h, sidebar, scale }) {
  ev(`electronWindow.setBounds({x: 14, y: 39, width: ${w}, height: ${h}})`);
  ev(`app.workspace.${sidebar ? "leftSplit.expand" : "leftSplit.collapse"}(); app.workspace.rightSplit.collapse(); 'ok'`);
  ev(`app.changeTheme('${dark ? "obsidian" : "moonstone"}'); 'ok'`);
  ob("open", `path=${file}`);
  if (sidebar) {
    // Only the Showcase and Demo folders open in the file explorer.
    ev(`(() => { const fe = app.workspace.getLeavesOfType('file-explorer')[0]?.view; if (!fe) return 'none'; for (const [p, item] of Object.entries(fe.fileItems)) { if (item.setCollapsed && p !== '/') item.setCollapsed(!['Showcase', 'Demo'].includes(p)); } return 'ok'; })()`);
  }
  settled({ label: name, file });
  ev(`(() => { const v = app.workspace.getMostRecentLeaf().view; v.setState({...v.getState(), mode: 'preview'}, {history: false}); return 'ok'; })()`);
  settled({ label: name });
  ev(`(() => { app.workspace.getMostRecentLeaf().view.metadataEditor?.setCollapse?.(true, false); document.querySelectorAll('.workspace-leaf.mod-active .metadata-container').forEach(c => c.classList.add('is-collapsed')); return 'ok'; })()`);
  ev(`(() => { app.workspace.getMostRecentLeaf().view.previewMode.applyScroll(0); document.activeElement?.blur(); return 'ok'; })()`);
  settled({ label: name });
  const mode = ev(`app.workspace.getMostRecentLeaf().view.getMode()`);
  if (!mode.includes("preview")) throw new Error(`${name}: not in Reading View (${mode})`);
  const png = join(tmp, `${name}.png`);
  screenshot(png, { label: name, scale });
  run("sips", ["-Z", String(w), "-s", "format", "jpeg", "-s", "formatOptions", "82", png, "--out", join(out, `${name}.jpg`)], { stdio: "ignore" });
  console.log(`Captured ${name}`);
}

const minimiseAgain = showWindow();
await sleep(800);
const original = JSON.parse(ev(`JSON.stringify({b: electronWindow.getBounds(), ls: app.workspace.leftSplit.collapsed, dark: document.body.classList.contains('theme-dark'), file: app.workspace.getActiveFile()?.path, companion: !!app.plugins.plugins['composure-companion']})`));
writeFileSync(join(tmp, "original-state.json"), JSON.stringify(original));
try {
  disableCompanion();
  await sleep(1500);
  for (const [name, file] of desktop) {
    for (const dark of [false, true]) await shot(`${name}-${dark ? "dark" : "light"}`, file, dark, { w: 1600, h: 1000, sidebar: true, scale: 2 });
  }
  ob("dev:mobile", "on");
  await sleep(4000);
  disableCompanion(); // mobile emulation reloads the app and its plugins
  await sleep(1500);
  // No scale under mobile emulation, which sets its own device metrics.
  for (const [name, file, dark] of phone) await shot(name, file, dark, { w: 430, h: 900, sidebar: false });
} finally {
  if (ev(`app.isMobile`) === "true") {
    ob("dev:mobile", "off");
    await sleep(4000);
  }
  if (original.companion) ev(`!!app.plugins.plugins['composure-companion'] ? 'on' : app.plugins.enablePlugin('composure-companion').then(() => 'on')`);
  ev(`electronWindow.setBounds(${JSON.stringify(original.b)})`);
  ev(`app.changeTheme('${original.dark ? "obsidian" : "moonstone"}'); 'ok'`);
  ev(`app.workspace.leftSplit.${original.ls ? "collapse" : "expand"}(); 'ok'`);
  if (original.file) ob("open", `path=${original.file}`);
  rmSync(tmp, { recursive: true, force: true });
  await sleep(1500); // macOS ignores a minimise while the window is still resizing
  minimiseAgain();
  console.log("Restored Obsidian");
}
