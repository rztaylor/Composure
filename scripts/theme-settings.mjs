// Theme settings for the capture scripts, applied in the running Obsidian the
// way Composure Companion applies them: classes and --composure-user-*
// variables on body, named by settings-contract.json. Each function returns
// JavaScript for `obsidian eval`. The capture scripts turn the companion off
// first, so nothing else changes these names while they run.
import { readFileSync } from 'node:fs';

const contract = JSON.parse(readFileSync(new URL('../settings-contract.json', import.meta.url), 'utf8'));
const settings = new Map(contract.sections.flatMap((s) => s.settings).map((s) => [s.id, s]));

// Every class the contract names; clearing removes them all.
const allClasses = [...settings.values()].flatMap((s) =>
  s.kind === 'choice' ? s.options.map((o) => o.value) : s.kind === 'toggle' ? [s.class] : s.kind === 'style-toggle' ? Object.values(s.classes) : []);
const STYLE_ID = 'composure-capture-settings';

// Variables go in one style element, so a themed colour can differ by mode.
const varRule = (s, value) => {
  if (s.kind === 'themed-colour') {
    return `body.theme-light { ${s.variable}: ${value.light}; } body.theme-dark { ${s.variable}: ${value.dark}; }`;
  }
  return `body { ${s.variable}: ${value}; }`;
};

/** JavaScript that sets one setting (by contract id) to a value: an option value, true/false, {light, dark}, or the note styles a style toggle is on for. */
export function settingJs(id, value) {
  const s = settings.get(id);
  if (!s) throw new Error(`No setting ${id} in settings-contract.json`);
  if (s.kind === 'choice') {
    if (!s.options.some((o) => o.value === value)) throw new Error(`${id} has no option ${value}`);
    const others = s.options.map((o) => o.value);
    return `(() => { document.body.classList.remove(...${JSON.stringify(others)}); document.body.classList.add(${JSON.stringify(value)}); return 'ok'; })()`;
  }
  if (s.kind === 'toggle') return `(() => { document.body.classList.toggle(${JSON.stringify(s.class)}, ${!!value}); return 'ok'; })()`;
  if (s.kind === 'style-toggle') {
// A class stands for the state that is not the style's default.
    const unknown = value.find((style) => !s.classes[style]);
    if (unknown) throw new Error(`${id} is not offered for ${unknown}`);
    const on = Object.keys(s.classes).filter((style) => value.includes(style) !== (s.default ?? []).includes(style)).map((style) => s.classes[style]);
    return `(() => { document.body.classList.remove(...${JSON.stringify(Object.values(s.classes))}); document.body.classList.add(...${JSON.stringify(on)}); return 'ok'; })()`;
  }
  if (s.kind === 'variable-choice' || s.kind === 'themed-colour') {
    const rule = varRule(s, value);
    return `(() => { let el = document.getElementById('${STYLE_ID}'); if (!el) { el = document.head.createEl('style', {attr: {id: '${STYLE_ID}'}}); } el.textContent += ${JSON.stringify(rule + '\n')}; return 'ok'; })()`;
  }
  throw new Error(`${id} is ${s.kind}, which cannot be set`);
}

/** JavaScript that sets several [id, value] pairs. */
export const settingsJs = (pairs) => `(() => { ${pairs.map(([id, v]) => settingJs(id, v)).join('; ')}; return 'ok'; })()`;

/** JavaScript that removes every setting class and variable this module can set. */
export const clearSettingsJs = () =>
  `(() => { document.body.classList.remove(...${JSON.stringify(allClasses)}); document.getElementById('${STYLE_ID}')?.remove(); return 'ok'; })()`;

/** JavaScript that counts setting classes and variables already on body (from a plugin or a snippet). */
export const settingsPresentJs = () =>
  `(() => { const cls = ${JSON.stringify(allClasses)}.filter((c) => document.body.classList.contains(c)); const vars = [...document.body.style].filter((p) => p.startsWith('--composure-user-')); return String(cls.length + vars.length); })()`;
