// Runs the external tools the capture and render scripts depend on, with a
// time limit that cannot be ignored. Node's own `timeout` sends SIGTERM and
// then waits for the child to exit. The obsidian command-line tool usually
// exits on SIGTERM, but not always: on 2026-12-14 a guide run waited 14 hours
// on one call that had been sent SIGTERM after 30 s (COM-75). Here a call past
// its limit is killed with SIGKILL, which it cannot ignore.

import { execFileSync } from "node:child_process";

// Run a command and return its output, killing it after `timeout` ms.
export const run = (command, args, { timeout = 60000, ...options } = {}) =>
  execFileSync(command, args, { encoding: "utf8", ...options, timeout, killSignal: "SIGKILL" });

// Call the obsidian CLI on the test vault. A call that fails or runs past its
// limit is retried; after the last attempt the run stops with a clear message.
// `label` (such as the shot being taken) starts the retry and failure messages.
export const obsidian = (args, { timeout = 30000, attempts = 3, label } = {}) => {
  const what = `${label ? `${label}: ` : ""}obsidian ${args[0]}`;
  for (let attempt = 1; ; attempt++) {
    try {
      return run("obsidian", ["vault=composure-test-vault", ...args], { timeout }).trim();
    } catch (error) {
      const why = error.signal === "SIGKILL" ? `no answer within ${timeout / 1000} s` : error.message.split("\n")[0];
      if (attempt >= attempts) {
        throw new Error(`${what} failed ${attempts} times (${why}); stopping the run`, { cause: error });
      }
      console.log(`retrying ${what} (${why})`);
    }
  }
};

// Obsidian cannot screenshot a minimised window: dev:screenshot then never
// answers. Bring the window back for the run and return a function that
// minimises it again afterwards, if it was minimised to begin with.
export const showWindow = () => {
  const was = obsidian(["eval", "code=(() => { const m = electronWindow.isMinimized(); if (m) electronWindow.restore(); electronWindow.show(); return String(m); })()"]).replace(/^=> /, "") === "true";
  if (was) console.log("Obsidian was minimised; restored it for the capture");
  return () => {
    if (was) obsidian(["eval", "code=electronWindow.minimize(); 'ok'"]);
  };
};

// The main window's picture, as dev:screenshot takes it (webContents.capturePage), but asking
// for a fresh frame first: capturePage waits for one, and dev:screenshot sometimes got none for
// 30 s (COM-103). Up to three tries of 7 s in one eval, within the CLI's limit. Writes the PNG to
// `png` and returns the try that worked; throws if none did.
// capturePage gives the display's own pixels, so on a non-Retina display the picture is 1x. With
// `scale` (such as 2), the picture is taken through the DevTools protocol instead, with the device
// scale factor emulated for the shot and cleared afterwards, so it has that many pixels per point
// on any display (COM-98). The override is cleared in the eval's own `finally`, which runs in
// Obsidian even if this process is killed, and every protocol call has a time limit so that
// `finally` is always reached; detaching the debugger (when this call attached it) also drops it.
// Refused under mobile emulation, which sets its own device metrics that clearing would undo.
export const screenshot = (png, { label, scale } = {}) => {
  const write = `require('fs').writeFileSync(${JSON.stringify(png)}, data)`;
  const take = scale
    ? `if (app.isMobile) return 'refused: a scale is not for mobile emulation'; const d = electronWindow.webContents.debugger; const limit = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]); const was = d.isAttached(); if (!was) d.attach('1.3'); try { if (!(await limit(d.sendCommand('Emulation.setDeviceMetricsOverride', {width: 0, height: 0, deviceScaleFactor: ${Number(scale)}, mobile: false}), 3000))) return 'scale not applied within 3 s'; await new Promise(r => setTimeout(r, 400)); for (let i = 1; i <= 3; i++) { const r = await Promise.race([d.sendCommand('Page.captureScreenshot', {format: 'png'}), new Promise(r => setTimeout(r, 7000))]); if (r) { const data = Buffer.from(r.data, 'base64'); ${write}; return String(i); } } return 'timed out'; } finally { await limit(d.sendCommand('Emulation.clearDeviceMetricsOverride').catch(() => {}), 2000); if (!was) d.detach(); }`
    : `const wc = electronWindow.webContents; for (let i = 1; i <= 3; i++) { wc.invalidate(); const img = await Promise.race([wc.capturePage(), new Promise(r => setTimeout(r, 7000))]); if (img) { const data = img.toPNG(); ${write}; return String(i); } } return 'timed out';`;
  const answer = obsidian(["eval", `code=(async () => { ${take} })()`], { label }).replace(/^=> /, "");
  if (answer !== "1" && answer !== "2" && answer !== "3") throw new Error(`${label ? `${label}: ` : ""}no picture of the window (${answer.slice(0, 120)})`);
  if (answer !== "1") console.log(`${label ? `${label}: ` : ""}picture on try ${answer}`);
  return Number(answer);
};

// Wait until the notes on screen have finished rendering (COM-106): every image has loaded,
// diagrams are drawn, Patchwork galleries are laid out, fonts are in, nothing is animating, and the size, scroll position and
// pictures of each note have been still for `still` ms. With `file`, that note must be the active
// one first. Reading View draws only the sections near the view, so wait again after a scroll.
// Patchwork 1.1.1 hides a gallery until it has measured it and now and then leaves it hidden until
// its width changes, so one still hidden after a second is nudged by a pixel.
// Throws, saying what it was waiting for, after `ms`.
export const settled = ({ label, file, still = 400, ms = 12000 } = {}) => {
  const state = `() => {
    const waiting = [];
    ${file ? `if (app.workspace.getActiveFile()?.path !== ${JSON.stringify(file)}) waiting.push(${JSON.stringify(`${file} to open`)});` : ""}
    const views = [...document.querySelectorAll('.workspace-leaf-content[data-type="markdown"] :is(.markdown-reading-view > .markdown-preview-view, .markdown-source-view)')].filter(v => v.offsetParent);
    if (!views.length) waiting.push('a note');
    const images = views.flatMap(v => [...v.querySelectorAll('img:not(.cm-widgetBuffer)')]);
    const late = images.filter(i => !i.complete || !i.naturalWidth);
    if (late.length) waiting.push(late.length + ' images, first ' + (late[0].getAttribute('src') || late[0].alt || '').split('/').pop().slice(0, 60));
    if (views.some(v => v.querySelector('.markdown-rendered code.language-mermaid, .mermaid:not(:has(svg))'))) waiting.push('a diagram');
    const hidden = views.flatMap(v => [...v.querySelectorAll('.patchwork-laying-out')]);
    if (hidden.length) waiting.push('a Patchwork gallery to be laid out');
    if (document.fonts.status !== 'loaded') waiting.push('fonts');
    if (document.getAnimations().some(a => a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime) && !a.effect.target?.closest('.is-flashing'))) waiting.push('an animation');
    const drawn = views.map(v => { const s = v.querySelector('.cm-scroller') ?? v; return [s.clientWidth, s.clientHeight, s.scrollHeight, Math.round(s.scrollTop), v.querySelectorAll('*').length]; });
    return { waiting, hidden, seen: JSON.stringify([drawn, images.map(i => { const r = i.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; })]) };
  }`;
  const answer = obsidian(["eval", `code=(async () => { const state = ${state.replace(/\n\s*/g, " ")}; const end = Date.now() + ${ms}; let seen = '', since = Date.now(), stuck = 0; for (;;) { const now = state(); if (!now.hidden.length) stuck = 0; else if (!stuck) stuck = Date.now(); else if (Date.now() - stuck > 1000) { for (const g of now.hidden) g.style.width = 'calc(100% - 1px)'; await new Promise(r => setTimeout(r, 100)); for (const g of now.hidden) g.style.width = ''; stuck = 0; } if (now.waiting.length || now.seen !== seen) { seen = now.seen; since = Date.now(); } else if (Date.now() - since >= ${still}) return 'ok'; if (Date.now() > end) return now.waiting.join(', ') || 'the layout to keep still'; await new Promise(r => setTimeout(r, 50)); } })()`], { label }).replace(/^=> /, "");
  if (answer !== "ok") throw new Error(`${label ? `${label}: ` : ""}still waiting after ${ms / 1000} s for ${answer}`);
};
