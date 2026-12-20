#!/usr/bin/env node
// Captures the user guide's screenshots (docs/media/guide/) from the running Obsidian app,
// through the Obsidian CLI, in composure-test-vault only. macOS (uses sips).
//
//   node scripts/capture-guide.mjs            every shot
//   node scripts/capture-guide.mjs quotes     only shots whose name contains "quotes"
//
// Each shot opens a note (optionally at a heading) in Reading View or Live Preview, light or
// dark, with Properties folded and keyboard focus cleared, in a 1100 x 760 window with both
// sidebars collapsed, and saves a JPEG 1100 px wide. Theme settings a shot sets (classes and
// variables on body, from settings-contract.json) are cleared straight after it. The companion plugin is disabled while capturing, except for its
// own shots, and PDF pages come from Obsidian's own export. Phone shots use Obsidian's mobile emulation (not a real device). Window size, mode,
// sidebars, open note and plugin state are restored at the end.
//
// The captions in docs/user/ name each shot's presentation, view and mode: keep them in step
// with this list.
import { obsidian, run, showWindow } from "./run.mjs";
import { settingJs, settingsJs, clearSettingsJs, settingsPresentJs } from "./theme-settings.mjs";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const out = resolve(import.meta.dirname, "..", "docs", "media", "guide");
const tmp = mkdtempSync(join(tmpdir(), "composure-guide-"));
const only = process.argv[2];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ob = (...args) => obsidian(args);
const ev = (code) => ob("eval", `code=${code}`).replace(/^=> /, "");

const set = settingJs;
const sets = settingsJs;

const F = "Fixtures/";
// name, note (path, or path#Heading), then options: live (Live Preview), dark, props (Properties
// unfolded, without saving the fold; otherwise folded), w/h (window), setup (JavaScript run in
// Obsidian before the shot; anything it sets on body is cleared afterwards), at (scroll to the
// first source line containing this text), cls (a note class, such as a width, borrowed for
// the shot), sidebar (file explorer open).
const shots = [
  // Presentations
  ["technical-reading-light", F + "Technical runbook.md"],
  ["everyday-reading-light", F + "Weekend jobs.md"],
  ["editorial-reading-light", F + "Editorial essay.md"],
  ["portfolio-reading-light", F + "Portfolio travel journal.md"],
  ["technical-reading-dark", F + "Technical runbook.md", { dark: true }],
  ["editorial-reading-dark", F + "Editorial essay.md", { dark: true }],
  ["portfolio-reading-dark", F + "Portfolio travel journal.md", { dark: true }],
  ["technical-live-light", F + "Technical runbook.md", { live: true }],
  ["width-standard", "Demo/Operating Kubernetes with k9s.md", { at: "## RB-1 Orient on the cluster", w: 1500, h: 820, cls: { remove: "composure-wide", add: "composure-standard" } }],
  ["width-wide", "Demo/Operating Kubernetes with k9s.md", { at: "## RB-1 Orient on the cluster", w: 1500, h: 820 }],
  ["width-full", "Demo/Operating Kubernetes with k9s.md", { at: "## RB-1 Orient on the cluster", w: 1500, h: 820, cls: { remove: "composure-wide", add: "composure-full" } }],

  // Writing
  ["headings-reading-light", F + "Headings.md"],
  ["headings-live-light", F + "Headings.md", { live: true }],
  ["quotes-editorial", F + "Quotes editorial.md"],
  ["quotes-portfolio", F + "Quotes portfolio.md"],
  ["quotes-featured", F + "Quotes editorial.md", { at: "[!quote|feature]" }],
  ["lists-editorial", F + "Elements.md#Lists"],
  ["lists-technical", F + "Elements technical.md#Lists"],
  ["tables-editorial", F + "Elements.md#Tables"],
  ["table-styles", F + "Table styles editorial.md#A numeric table"],
  ["code-technical-light", F + "Elements technical.md#Code"],
  ["code-editorial-dark", F + "Elements.md#Code", { dark: true }],
  ["links-tags", F + "Elements.md#Rules, footnotes and tags"],
  ["callouts-light", F + "Callouts and embeds.md#Callout types"],
  ["callouts-dark", F + "Callouts and embeds.md#Callout types", { dark: true }],
  ["callouts-bare", F + "Callouts manual editorial.md"],
  ["properties", F + "Properties.md", { props: true }],
  ["properties-strip", "Demo/Operating Kubernetes with k9s.md", { props: true, live: true, cls: { add: "composure-properties-strip" } }],
  ["embeds", F + "Callouts and embeds.md#Embeds"],
  ["embeds-seamless", F + "Embeds seamless editorial.md"],
  ["mermaid", F + "Callouts and embeds.md", { at: "## Mermaid", sel: ".mermaid" }],

  // Images
  ["image-landscape-portfolio", F + "Images portfolio.md#A landscape on its own", { w: 1400, h: 900 }],
  ["image-landscape-editorial", F + "Images.md#A landscape on its own", { w: 1400, h: 900 }],
  ["image-consecutive", F + "Images portfolio.md#Consecutive images", { w: 1400, h: 900 }],
  ["image-sizes", F + "Images.md#Explicit sizes are kept"],
  ["image-caption", F + "Images portfolio.md#A real caption", { w: 1400, h: 900 }],
  ["image-hero", F + "Images portfolio.md", { at: "## A hero, by choice" }],
  ["patchwork-gallery", F + "Patchwork portfolio.md#A justified gallery", { w: 1400, h: 900 }],
  ["patchwork-collage", F + "Patchwork portfolio.md#A template collage", { w: 1400, h: 900 }],

  // Settings (set on body, as Composure Companion does)
  ["set-palette-graphite-light", F + "Technical runbook.md", { setup: set("composure-palette-light", "composure-palette-light-graphite") }],
  ["set-palette-flexoki-light", F + "Editorial essay.md", { setup: set("composure-palette-light", "composure-palette-light-flexoki") }],
  ["set-palette-graphite-dark", F + "Technical runbook.md", { dark: true, setup: set("composure-palette-dark", "composure-palette-dark-graphite") }],
  ["set-palette-flexoki-dark", F + "Editorial essay.md", { dark: true, setup: set("composure-palette-dark", "composure-palette-dark-flexoki") }],
  ["set-chrome-default", F + "Editorial essay.md", { sidebar: true, w: 1300 }],
  ["set-chrome-low", F + "Editorial essay.md", { sidebar: true, w: 1300, setup: set("composure-chrome-light", "composure-chrome-light-low") }],
  ["set-chrome-raised", F + "Editorial essay.md", { sidebar: true, w: 1300, setup: set("composure-chrome-light", "composure-chrome-light-raised") }],
  ["set-chrome-true-black", F + "Editorial essay.md", { sidebar: true, w: 1300, dark: true, setup: set("composure-chrome-dark", "composure-chrome-dark-black") }],
  ["set-title-ruled", F + "Technical sample.md", { setup: set("composure-title", "composure-title-ruled") }],
  ["set-title-quiet", F + "Editorial sample.md", { setup: set("composure-title", "composure-title-quiet") }],
  ["set-headings-border", F + "Editorial essay.md", { setup: sets([["composure-h1-treatment", "composure-h1-left-border"], ["composure-h2-treatment", "composure-h2-left-border"], ["composure-h3-treatment", "composure-h3-left-border"]]) }],
  ["set-headings-band", F + "Editorial essay.md", { setup: sets([["composure-h2-treatment", "composure-h2-band"]]) }],
  ["set-callouts-mono", F + "Callouts and embeds.md#Callout types", { setup: set("composure-callouts-monochrome", true) }],
  ["set-callouts-manual", F + "Callouts and embeds.md#Callout types", { setup: set("composure-callouts-manual", true) }],
];

// Phone-width shots, in Obsidian's mobile emulation.
const phone = [
  ["phone-technical-light", F + "Technical runbook.md"],
  ["phone-portfolio-light", F + "Portfolio travel journal.md#Havana"],
  ["phone-editorial-dark", F + "Editorial essay.md", { dark: true }],
];

const leafView = `app.workspace.getMostRecentLeaf().view`;

async function shot(name, target, opts = {}) {
  const { live = false, dark = false, props = false, w = 1100, h = 760, sidebar = false, setup, cls, at, sel } = opts;
  const [path, heading] = target.split("#");
  ev(`electronWindow.setBounds({x: 14, y: 39, width: ${w}, height: ${h}})`);
  ev(`app.workspace.leftSplit.${sidebar ? "expand" : "collapse"}(); app.workspace.rightSplit.collapse(); 'ok'`);
  ev(`app.changeTheme('${dark ? "obsidian" : "moonstone"}'); 'ok'`);
  if (setup) ev(setup);
  ob("open", `path=${path}`);
  await sleep(500);
  ev(`(() => { const v = ${leafView}; v.setState({...v.getState(), mode: '${live ? "source" : "preview"}', source: false}, {history: false}); return 'ok'; })()`);
  await sleep(900);
  if (cls) {
    // A width class for this shot only: on the rendered note, never in the file.
    ev(`(() => { for (const el of ${leafView}.containerEl.querySelectorAll('.markdown-preview-view, .markdown-source-view')) { ${cls.remove ? `el.classList.remove('${cls.remove}');` : ""} ${cls.add ? `el.classList.add('${cls.add}');` : ""} } return 'ok'; })()`);
  }
  if (props) {
    // Open even where the note was left folded (without saving the fold).
    ev(`(() => { ${leafView}.metadataEditor?.setCollapse?.(false, false); return 'ok'; })()`);
  } else {
    ev(`(() => { ${leafView}.metadataEditor?.setCollapse?.(true, false); document.querySelectorAll('.workspace-leaf.mod-active .metadata-container').forEach(c => c.classList.add('is-collapsed')); return 'ok'; })()`);
  }
  if (at) {
    const go = `(() => { const v = ${leafView}; const line = v.data.split('\\n').findIndex(l => l.includes(${JSON.stringify(at)})); v.currentMode.applyScroll(Math.max(0, line - 1)); return line; })()`;
    // Twice: pictures above the line load after the first scroll and push it down.
    ev(go);
    await sleep(900);
    ev(go);
  } else if (heading) {
    ev(`app.workspace.openLinkText(${JSON.stringify(target.replace(/\.md#/, "#"))}, '', false).then(() => 'ok')`);
  } else {
    ev(`(() => { const v = ${leafView}; v.getMode() === 'preview' ? v.previewMode.applyScroll(0) : v.editor.scrollTo(0, 0); return 'ok'; })()`);
  }
  await sleep(1400);
  if (sel) {
    // Reading View renders sections as they come near; bring a late one into the middle.
    ev(`(() => { ${leafView}.containerEl.querySelector(${JSON.stringify(sel)})?.scrollIntoView({block: 'center'}); return 'ok'; })()`);
    await sleep(900);
  }
  // Obsidian flashes the heading a link lands on; the shot should not show that.
  ev(`(() => { document.querySelectorAll('.is-flashing').forEach(el => el.classList.remove('is-flashing')); document.activeElement?.blur(); return 'ok'; })()`);
  await sleep(300);
  const mode = ev(`${leafView}.getMode()`);
  if (mode.includes("preview") === live) throw new Error(`${name}: wrong view (${mode})`);
  const png = join(tmp, `${name}.png`);
  ob("dev:screenshot", `path=${png}`);
  run("sips", ["-Z", String(Math.max(w, h)), "-s", "format", "jpeg", "-s", "formatOptions", "72", png, "--out", join(out, `${name}.jpg`)], { stdio: "ignore" });
  if (setup) ev(clearSettingsJs());
  if (cls) {
    // Put the classes back: Obsidian reuses these elements for the next note.
    ev(`(() => { for (const el of ${leafView}.containerEl.querySelectorAll('.markdown-preview-view, .markdown-source-view')) { ${cls.add ? `el.classList.remove('${cls.add}');` : ""} ${cls.remove ? `el.classList.add('${cls.remove}');` : ""} } return 'ok'; })()`);
  }
  console.log(`Captured ${name}`);
}

const save = (name, png, size) => {
  run("sips", ["-Z", String(size), "-s", "format", "jpeg", "-s", "formatOptions", "72", png, "--out", join(out, `${name}.jpg`)], { stdio: "ignore" });
  console.log(`Captured ${name}`);
};
const base = async ({ w = 1100, h = 760, dark = false } = {}) => {
  ev(`electronWindow.setBounds({x: 14, y: 39, width: ${w}, height: ${h}})`);
  ev(`app.workspace.leftSplit.collapse(); app.workspace.rightSplit.collapse(); app.changeTheme('${dark ? "obsidian" : "moonstone"}'); 'ok'`);
};
const reading = `(() => { for (const l of app.workspace.getLeavesOfType('markdown')) { const v = l.view; v.setState({...v.getState(), mode: 'preview'}, {history: false}); v.metadataEditor?.setCollapse?.(true, false); } document.activeElement?.blur(); return 'ok'; })()`;
const grab = (name, size) => {
  const png = join(tmp, `${name}.png`);
  ob("dev:screenshot", `path=${png}`);
  save(name, png, size);
};

// Shots that need more than opening a note.
const specials = {
  // Two notes side by side, each with its own presentation.
  "split-technical-portfolio": async () => {
    await base({ w: 1500, h: 820 });
    ob("open", `path=${F}Technical runbook.md`);
    await sleep(500);
    ev(`app.workspace.getLeaf('split', 'vertical').openFile(app.vault.getAbstractFileByPath('${F}Portfolio travel journal.md')).then(() => 'ok')`);
    await sleep(900);
    ev(reading);
    await sleep(1500);
    grab("split-technical-portfolio", 1500);
    ev(`app.workspace.getMostRecentLeaf().detach(); 'ok'`);
  },
  // Obsidian's own PDF export, without the dialog (see .agents/facts/testing.md); page 1 at 110 dpi.
  "pdf-technical": () => pdf("pdf-technical", F + "Technical runbook.md", false),
  "pdf-editorial": () => pdf("pdf-editorial", F + "Editorial essay.md", true),
  // The top of the companion plugin's settings page, where the theme's settings start. Obsidian
  // 1.15 opens Settings in a window of its own, which dev:screenshot does not capture.
  "companion-settings": async () => {
    await base();
    companion(true);
    await sleep(1500);
    ev(`(() => { app.setting.open(); app.setting.openTabById('composure-companion'); return 'ok'; })()`);
    await sleep(1500);
    const png = join(tmp, "companion-settings.png");
    ev(`(async () => { const w = app.setting.win?.electronWindow; if (!w) return 'no window'; w.setSize(1000, 760); await new Promise(r => setTimeout(r, 800)); app.setting.win.document.activeElement?.blur(); const img = await w.webContents.capturePage(); require('fs').writeFileSync(${JSON.stringify(png)}, img.toPNG()); return 'ok'; })()`);
    ev(`(() => { app.setting.close(); return 'ok'; })()`);
    save("companion-settings", png, 1000);
    companion(false);
  },
  // The companion plugin's Style menu and folded Properties. Needs the plugin installed in the
  // test vault.
  "plugin-menu": async () => {
    await base();
    companion(true);
    await sleep(1500);
    ob("open", `path=${F}Editorial sample.md`);
    await sleep(900);
    ev(reading);
    await sleep(900);
    // Obsidian's own menu can be photographed; the macOS native one cannot. Put the setting back after.
    const native = ev(`(() => { const was = app.vault.getConfig('nativeMenus'); app.vault.setConfig('nativeMenus', false); return JSON.stringify(was ?? null); })()`);
    const restoreMenus = () => ev(`(() => { app.vault.setConfig('nativeMenus', ${native}); return 'ok'; })()`);
    // The Style button's label follows the note, so it is found by the class the companion gives it.
    const opened = ev(`(() => { const b = app.workspace.getMostRecentLeaf().view.containerEl.querySelector('.view-action.composure-companion-action-style'); if (!b) return 'no button'; b.click(); return document.querySelector('.menu') ? 'ok' : 'no menu'; })()`);
    if (opened !== "ok") { restoreMenus(); throw new Error(`plugin-menu: ${opened}`); }
    await sleep(600);
    grab("plugin-menu", 1100);
    ev(`(() => { document.querySelectorAll('.menu').forEach(m => m.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}))); document.body.click(); return 'ok'; })()`);
    restoreMenus();
    await sleep(400);
    grab("plugin-properties", 1100);
    companion(false);
  },
};

async function pdf(name, path, dark) {
  await base({ dark });
  ob("open", `path=${path}`);
  await sleep(900);
  ev(reading);
  await sleep(900);
  const file = join(tmp, `${name}.pdf`);
  ev(`(async () => { const v = app.workspace.getMostRecentLeaf().view; let modal; Object.defineProperty(Object.prototype, 'ctaEl', {configurable: true, set(x) { modal = this; delete Object.prototype.ctaEl; this.ctaEl = x; }}); v.printToPdf(); delete Object.prototype.ctaEl; modal.close(); await modal.printToPdf({includeName: true, pageSize: 'A4', landscape: false, marginsType: 0, scale: 1, open: false, filepath: ${JSON.stringify(file)}}); return 'ok'; })()`);
  await sleep(2500);
  run("pdftoppm", ["-r", "110", "-png", "-f", "1", "-l", "1", "-singlefile", file, join(tmp, name)]);
  save(name, join(tmp, `${name}.png`), 1287);
}

const wanted = (list) => list.filter(([name]) => !only || name.includes(only));
const companion = (on) =>
  ev(on
    ? `app.plugins.plugins['composure-companion'] ? 'on' : app.plugins.enablePlugin('composure-companion').then(() => 'on')`
    : `app.plugins.plugins['composure-companion'] ? app.plugins.disablePlugin('composure-companion').then(() => 'off') : 'none'`);

mkdirSync(out, { recursive: true });
const minimiseAgain = showWindow();
await sleep(800);
const original = JSON.parse(ev(`JSON.stringify({b: electronWindow.getBounds(), ls: app.workspace.leftSplit.collapsed, rs: app.workspace.rightSplit.collapsed, dark: document.body.classList.contains('theme-dark'), file: app.workspace.getActiveFile()?.path, companion: app.plugins.enabledPlugins.has('composure-companion')})`));
try {
  companion(false);
  await sleep(1200);
  // With the companion off, nothing should be left on body; something that still is (another
  // plugin or a snippet) would show in every shot.
  if (ev(settingsPresentJs()) !== "0") throw new Error("Composure setting classes or variables are on body with the companion off; remove their source first.");
  for (const [name, target, opts] of wanted(shots)) await shot(name, target, opts);
  for (const [name, take] of Object.entries(specials)) if (!only || name.includes(only)) await take();
  if (wanted(phone).length) {
    ob("dev:mobile", "on");
    await sleep(4000);
    companion(false); // mobile emulation reloads the app and its plugins
    await sleep(1500);
    for (const [name, target, opts] of wanted(phone)) await shot(name, target, { ...opts, w: 430, h: 900 });
  }
} finally {
  if (ev(`app.isMobile`) === "true") {
    ob("dev:mobile", "off");
    await sleep(4000);
  }
  ev(clearSettingsJs());
  if (original.companion) companion(true);
  ev(`electronWindow.setBounds(${JSON.stringify(original.b)})`);
  ev(`app.changeTheme('${original.dark ? "obsidian" : "moonstone"}'); 'ok'`);
  ev(`app.workspace.leftSplit.${original.ls ? "collapse" : "expand"}(); app.workspace.rightSplit.${original.rs ? "collapse" : "expand"}(); 'ok'`);
  if (original.file) ob("open", `path=${original.file}`);
  rmSync(tmp, { recursive: true, force: true });
  await sleep(1500); // macOS ignores a minimise while the window is still resizing
  minimiseAgain();
  console.log("Restored Obsidian");
}
