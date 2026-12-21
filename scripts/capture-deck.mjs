#!/usr/bin/env node
// Captures the material for the README slides (docs/media/deck/) from the running Obsidian app,
// through the Obsidian CLI, in composure-test-vault only. macOS (uses sips).
// Usage: node scripts/capture-deck.mjs [name-part]     then: node scripts/render-deck.mjs
//
// Sections: one showcase note, Showcase/Four days to Machu Picchu.md, in a narrow 470 px window
// (so the text stays readable when three captures sit side by side on a slide), in each
// presentation, light and dark, cut from the section's heading down (the top of the note also in
// Everyday, with no class). The note has no cssclasses;
// the presentation class is put on the rendered note for the shot, never in the file.
// Palettes: the top of the same note in Graphite and Flexoki (set on body for the shot, as
// Composure Companion would, and cleared afterwards; the script refuses to run if a setting is
// already on body with the companion off).
// Split: two notes side by side in one window, light and dark.
// Windows: the three showcase notes from the top, and one with the file explorer open.
// The slides also use the phone and PDF pictures in docs/media/guide/.
import { obsidian, run, screenshot, settled, showWindow } from "./run.mjs";
import { settingJs, clearSettingsJs, settingsPresentJs } from "./theme-settings.mjs";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const out = resolve(import.meta.dirname, "..", "docs", "media", "deck", "captures");
const tmp = mkdtempSync(join(tmpdir(), "composure-deck-"));
const only = process.argv[2];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ob = (...args) => obsidian(args);
const ev = (code) => ob("eval", `code=${code}`).replace(/^=> /, "");
const view = `app.workspace.getMostRecentLeaf().view`;
const NOTE = "Showcase/Four days to Machu Picchu.md";
const W = 470, H = 1020;

// key, heading text (null: the top of the note)
const sections = [
  ["text", null],
  ["quotes", "Words to walk by"],
  ["callouts", "Before you go"],
  ["lists", "Packing list"],
  ["tables", "The four days"],
];
const presentations = ["technical", "editorial", "portfolio"];
const palettes = [
  ["graphite", "composure-palette-light-graphite", "composure-palette-dark-graphite"],
  ["flexoki", "composure-palette-light-flexoki", "composure-palette-dark-flexoki"],
];

const windows = [
  ["win-release", "Showcase/Release checklist.md", { w: 1100, h: 1000, sidebar: false }],
  ["win-rome", "Showcase/Rome at first light.md", { w: 1100, h: 1000, sidebar: false }],
  ["win-havana", "Showcase/Havana in colour.md", { w: 1100, h: 1000, sidebar: false }],
  // One window per note style, for the listing pictures (docs/media/listing/), the hero and the poster.
  ["style-everyday", "Showcase/This weekend.md", { w: 860, h: 860, sidebar: false }],
  ["style-technical", "Showcase/Release checklist.md", { w: 860, h: 860, sidebar: false }],
  ["style-editorial", "Showcase/A slower road to Trinidad.md", { w: 860, h: 1060, sidebar: false }],
  ["style-portfolio", "Showcase/Havana in colour.md", { w: 1000, h: 1000, sidebar: false }],
  ["app-rome", "Showcase/Rome at first light.md", { w: 1500, h: 940, sidebar: true }],
];
// The note's own scrollbar is hidden for the narrow shots, where it would sit over the text edge.
const scrollbar = (hide) => ev(`(() => { document.getElementById('composure-deck-capture')?.remove(); if (${hide}) { const st = document.createElement('style'); st.id = 'composure-deck-capture'; st.textContent = '.markdown-preview-view { scrollbar-width: none !important; } .markdown-preview-view::-webkit-scrollbar { display: none !important; }'; document.head.append(st); } return 'ok'; })()`);

const theme = (dark) => ev(`app.changeTheme('${dark ? "obsidian" : "moonstone"}'); 'ok'`);
const readingView = () => ev(`(() => { for (const l of app.workspace.getLeavesOfType('markdown')) { const v = l.view; v.setState({...v.getState(), mode: 'preview'}, {history: false}); v.metadataEditor?.setCollapse?.(true, false); } return 'ok'; })()`);
const setClass = (p) => ev(`(() => { for (const el of ${view}.containerEl.querySelectorAll('.markdown-preview-view')) { el.classList.remove('composure-technical', 'composure-editorial', 'composure-portfolio'); ${p && p !== "everyday" ? `el.classList.add('composure-${p}');` : ""} } return 'ok'; })()`);

// Screenshot the window and keep the rectangle (css px) x, y, w, h.
function grab(name, rect, quality = 80) {
  const png = join(tmp, `${name}.png`);
  // Two pixels per point on any display: the crop below and the slides expect it.
  screenshot(png, { label: name, scale: 2 });
  const [x, y, w, h] = rect.map((n) => Math.round(n * 2));
  run("sips", ["-c", String(h), String(w), "--cropOffset", String(y), String(x), "-s", "format", "jpeg", "-s", "formatOptions", String(quality), png, "--out", join(out, `${name}.jpg`)], { stdio: "ignore" });
  console.log(`Captured ${name}`);
}

async function section(key, heading, p, dark) {
  const name = `${key}-${p}-${dark ? "dark" : "light"}`;
  if (only && !name.includes(only)) return;
  theme(dark);
  setClass(p);
  settled({ label: name });
  const find = heading
    ? `[...v.containerEl.querySelectorAll('.markdown-preview-view h2')].find(h => h.textContent.trim() === ${JSON.stringify(heading)})`
    : `v.containerEl.querySelector('.markdown-preview-view .inline-title')`;
  // Scroll the heading near the top, twice: pictures and late sections move it.
  const line = heading ? `v.data.split('\\n').findIndex(l => l === ${JSON.stringify("## " + heading)})` : "0";
  for (let i = 0; i < 2; i++) {
    ev(`(() => { const v = ${view}; v.previewMode.applyScroll(Math.max(0, ${line})); return 'ok'; })()`);
    settled({ label: name });
    ev(`(() => { const v = ${view}; const el = ${find}; if (!el) return 'none'; const sc = v.containerEl.querySelector('.markdown-preview-view'); sc.scrollTop += el.getBoundingClientRect().top - sc.getBoundingClientRect().top - 24; document.activeElement?.blur(); return 'ok'; })()`);
    settled({ label: name });
  }
  const top = Number(ev(`(() => { const v = ${view}; const el = ${find}; return el ? el.getBoundingClientRect().top : -1; })()`));
  if (!(top >= 0)) throw new Error(`${name}: heading not found`);
  const y = Math.max(0, top - 22);
  // 700 tall is more than any slide shows.
  grab(name, [0, y, W, Math.min(700, H - y - 34)]);
}

async function palette(pal, lightValue, darkValue, dark) {
  if (only && !`palette-${pal}-editorial-${dark ? "dark" : "light"}`.includes(only)) return;
  ev(settingJs(dark ? "composure-palette-dark" : "composure-palette-light", dark ? darkValue : lightValue));
  try {
    await section(`palette-${pal}`, null, "editorial", dark);
  } finally {
    ev(clearSettingsJs());
  }
}

// A whole window: a showcase note from its top, with or without the file explorer.
async function windowShot(key, file, dark, { w, h, sidebar }) {
  const name = `${key}-${dark ? "dark" : "light"}`;
  if (only && !name.includes(only)) return;
  ev(`electronWindow.setBounds({x: 14, y: 39, width: ${w}, height: ${h}})`);
  ev(`app.workspace.leftSplit.${sidebar ? "expand" : "collapse"}(); 'ok'`);
  theme(dark);
  ob("open", `path=${file}`);
  if (sidebar) {
    // Only the Showcase and Demo folders open in the file explorer.
    ev(`(() => { const fe = app.workspace.getLeavesOfType('file-explorer')[0]?.view; if (!fe) return 'none'; for (const [p, item] of Object.entries(fe.fileItems)) { if (item.setCollapsed && p !== '/') item.setCollapsed(!['Showcase', 'Demo'].includes(p)); } return 'ok'; })()`);
  }
  settled({ label: name, file });
  readingView();
  settled({ label: name });
  ev(`(() => { const v = ${view}; v.containerEl.querySelectorAll('.metadata-container').forEach(c => c.classList.add('is-collapsed')); v.previewMode.applyScroll(0); document.activeElement?.blur(); return 'ok'; })()`);
  settled({ label: name });
  grab(name, [0, 0, w, h], 80);
}

// The same note at each width, in a wide window; the class goes on the rendered note, never the file.
// Widths: a busy runbook (prose, long table rows, a chart and terminal screenshots) at each width,
// zoomed out so a 900 px window lays the note out like a 1640 px wide pane and a lot of it shows.
// Light only: the slide is about width, not mode. The width class goes on the rendered note.
const WW = 900, WH = 1040, ZOOM = 0.55;
const WIDTH_NOTE = "Demo/Operating Kubernetes with k9s.md", WIDTH_FROM = "RB-2 Diagnose a crash-looping pod";
async function widthShot(width) {
  const name = `width-${width}-light`;
  if (only && !name.includes(only)) return;
  ev(`electronWindow.setBounds({x: 14, y: 39, width: ${WW}, height: ${WH}})`);
  ev(`app.workspace.leftSplit.collapse(); app.workspace.rightSplit.collapse(); 'ok'`);
  theme(false);
  ob("open", `path=${WIDTH_NOTE}`);
  settled({ label: name, file: WIDTH_NOTE });
  readingView();
  ev(`require('electron').webFrame.setZoomFactor(${ZOOM}); 'ok'`);
  settled({ label: name });
  ev(`(() => { for (const el of ${view}.containerEl.querySelectorAll('.markdown-preview-view')) { el.classList.remove('composure-standard', 'composure-wide', 'composure-full'); el.classList.add('composure-${width}'); } return 'ok'; })()`);
  settled({ label: name });
  // Scroll the section's heading to the top, twice: pictures above it load late and move it.
  const line = `v.data.split('\\n').findIndex(l => l === ${JSON.stringify("## " + WIDTH_FROM)})`;
  for (let i = 0; i < 2; i++) {
    ev(`(() => { const v = ${view}; v.previewMode.applyScroll(Math.max(0, ${line})); return 'ok'; })()`);
    settled({ label: name });
    ev(`(() => { const v = ${view}; const h = [...v.containerEl.querySelectorAll('.markdown-preview-view h2')].find(h => h.textContent.trim() === ${JSON.stringify(WIDTH_FROM)}); const sc = v.containerEl.querySelector('.markdown-preview-view'); sc.scrollTop += h.getBoundingClientRect().top - sc.getBoundingClientRect().top - 30; document.activeElement?.blur(); return 'ok'; })()`);
    settled({ label: name });
  }
  grab(name, [0, 0, WW, WH], 82);
  ev(`(() => { for (const el of ${view}.containerEl.querySelectorAll('.markdown-preview-view')) el.classList.remove('composure-${width}'); return 'ok'; })()`);
}

async function split(dark) {
  const name = `split-${dark ? "dark" : "light"}`;
  if (only && !name.includes(only)) return;
  const SW = 1500, SH = 900;
  ev(`electronWindow.setBounds({x: 14, y: 39, width: ${SW}, height: ${SH}})`);
  theme(dark);
  ob("open", "path=Showcase/Release checklist.md");
  settled({ label: name, file: "Showcase/Release checklist.md" });
  ev(`(async () => { const leaf = app.workspace.getLeaf('split', 'vertical'); await leaf.openFile(app.vault.getAbstractFileByPath('Showcase/Havana in colour.md')); return 'ok'; })()`);
  try {
    settled({ label: name });
    readingView();
    settled({ label: name });
    ev(`(() => { for (const l of app.workspace.getLeavesOfType('markdown')) { l.view.previewMode.applyScroll(0); l.view.containerEl.querySelectorAll('.metadata-container').forEach(c => c.classList.add('is-collapsed')); } document.activeElement?.blur(); return 'ok'; })()`);
    settled({ label: name });
    grab(name, [0, 0, SW, SH], 78);
  } finally {
    // Close the second pane even when the shot failed, as the guide script does.
    ev(`(() => { const ls = app.workspace.getLeavesOfType('markdown'); ls.slice(1).forEach(l => l.detach()); return 'ok'; })()`);
  }
  await sleep(500);
}

mkdirSync(out, { recursive: true });
const minimiseAgain = showWindow();
await sleep(800);
const original = JSON.parse(ev(`JSON.stringify({b: electronWindow.getBounds(), ls: app.workspace.leftSplit.collapsed, rs: app.workspace.rightSplit.collapsed, dark: document.body.classList.contains('theme-dark'), file: app.workspace.getActiveFile()?.path, companion: !!app.plugins.plugins['composure-companion']})`));
try {
  if (original.companion) ev(`app.plugins.disablePlugin('composure-companion').then(() => 'off')`);
  await sleep(1000);
  if (ev(settingsPresentJs()) !== "0") throw new Error("Composure setting classes or variables are on body with the companion off; remove their source first.");
  ev(`electronWindow.setBounds({x: 14, y: 39, width: ${W}, height: ${H}})`);
  ev(`app.workspace.leftSplit.collapse(); app.workspace.rightSplit.collapse(); 'ok'`);
  ob("open", `path=${NOTE}`);
  settled({ label: "setup", file: NOTE });
  readingView();
  settled({ label: "setup" });
  scrollbar(true);
  for (const [key, heading] of sections) {
    // The opening of the note also in Everyday (no class), for the typography slide.
    for (const p of key === "text" ? ["everyday", ...presentations] : presentations) for (const dark of [false, true]) await section(key, heading, p, dark);
  }
  for (const [pal, l, d] of palettes) for (const dark of [false, true]) await palette(pal, l, d, dark);
  setClass(null);
  scrollbar(false);
  for (const [key, file, o] of windows) for (const dark of [false, true]) await windowShot(key, file, dark, o);
  try {
    for (const width of ["standard", "wide", "full"]) await widthShot(width);
  } finally {
    ev(`require('electron').webFrame.setZoomFactor(1); 'ok'`);
  }
  ev(`app.workspace.leftSplit.collapse(); 'ok'`);
  for (const dark of [false, true]) await split(dark);
} finally {
  try { ev(clearSettingsJs()); } catch {}
  try { setClass(null); scrollbar(false); } catch {}
  if (original.companion) ev(`app.plugins.plugins['composure-companion'] ? 'on' : app.plugins.enablePlugin('composure-companion').then(() => 'on')`);
  ev(`electronWindow.setBounds(${JSON.stringify(original.b)})`);
  theme(original.dark);
  ev(`app.workspace.leftSplit.${original.ls ? "collapse" : "expand"}(); app.workspace.rightSplit.${original.rs ? "collapse" : "expand"}(); 'ok'`);
  if (original.file) ob("open", `path=${original.file}`);
  rmSync(tmp, { recursive: true, force: true });
  await sleep(1500); // macOS ignores a minimise while the window is still resizing
  minimiseAgain();
  console.log("Restored Obsidian");
}
