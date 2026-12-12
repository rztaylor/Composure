#!/usr/bin/env node
// Prints the contrast ratios of the palette as Markdown tables, for the
// acceptance evidence (docs/dev/ops/Acceptance-evidence.md). Same token
// source and arithmetic as test/contrast.test.mjs, which enforces the
// thresholds; this script only reports.
//
//   node scripts/contrast-report.mjs

import { pathToFileURL } from 'node:url';
import { readSource, readPalette, readPercent, readBase, readAccent, mix, contrast } from './contrast.mjs';

const AA = 4.5;
const NON_TEXT = 3;
const MODES = ['light', 'dark'];

// One row per foreground and background pair, with the minimum it must reach.
function rows(mode) {
  const source = readSource('20-palette.css');
  const palette = readPalette(source, mode);
  const field = readBase(readSource('80-chrome.css'), mode, '00');
  const tint = readPercent(source, mode, 'callout-tint');
  const selection = mix(readAccent(source, mode), palette.paper, readPercent(source, mode, 'selection-tint'));
  const surfaces = { paper: palette.paper, 'section fill': palette['section-fill'], 'quote fill (and inline code)': palette['quote-fill'] };
  const out = [];
  const add = (group, fg, fgHex, bg, bgHex, min) => out.push({ group, fg, fgHex, bg, bgHex, min, ratio: contrast(fgHex, bgHex) });

  for (const [name, label] of [['ink', 'Body text (ink)'], ['muted', 'Muted text'], ['link', 'Link'], ['link-hover', 'Link, hover'], ['code-ink', 'Inline code']]) {
    for (const [bg, hex] of Object.entries(surfaces)) add('Text', label, palette[name], bg, hex, AA);
  }
  // Code blocks have their own surface (COM-26).
  for (const [name, label] of [['ink', 'Code text (ink)'], ['muted', 'Comments, punctuation (muted)']]) {
    add('Syntax', label, palette[name], 'code fill', palette['code-fill'], AA);
  }
  for (const name of ['keyword', 'string', 'function', 'value', 'property', 'tag']) {
    add('Syntax', `Syntax ${name}`, palette[`syntax-${name}`], 'code fill', palette['code-fill'], AA);
  }
  for (const hue of ['blue', 'teal', 'green', 'ochre', 'orange', 'red', 'purple']) {
    const hex = palette[`callout-${hue}`];
    add('Callouts', `Callout title (${hue})`, hex, `${hue} callout surface`, mix(hex, palette.paper, tint), AA);
  }
  for (const [name, label] of [['focus', 'Focus ring'], ['control-border', 'Control outline']]) {
    for (const [bg, hex] of [['paper', palette.paper], ['chrome', palette.chrome], ['quote fill', palette['quote-fill']], ['section fill', palette['section-fill']], ['form field', field]]) {
      add('Non-text', label, palette[name], bg, hex, NON_TEXT);
    }
  }
  add('Selection', 'Body text (ink)', palette.ink, 'default selection', selection, AA);
  add('Selection', 'Muted text', palette.muted, 'default selection', selection, NON_TEXT);
  add('Selection', 'Link', palette.link, 'default selection', selection, NON_TEXT);
  add('Tooltip', 'Tooltip text (paper)', palette.paper, 'tooltip (ink)', palette.ink, AA);
  return out;
}

export function report() {
  const lines = [];
  for (const mode of MODES) {
    lines.push(`#### ${mode === 'light' ? 'Light' : 'Dark'} mode`, '');
    lines.push('| Group | Foreground | Background | Ratio | Minimum | Result |', '|---|---|---|---|---|---|');
    for (const r of rows(mode)) {
      lines.push(`| ${r.group} | ${r.fg} \`${r.fgHex}\` | ${r.bg} \`${r.bgHex}\` | ${r.ratio.toFixed(2)}:1 | ${r.min}:1 | ${r.ratio >= r.min ? 'pass' : '**fail**'} |`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(report());
}
