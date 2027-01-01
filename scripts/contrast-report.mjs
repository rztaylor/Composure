#!/usr/bin/env node
// Prints the contrast ratios of the palette as Markdown tables, for the
// acceptance evidence (docs/dev/ops/Acceptance-evidence.md). Same token
// source and arithmetic as test/contrast.test.mjs, which enforces the
// thresholds; this script only reports.
//
//   node scripts/contrast-report.mjs

import { pathToFileURL } from 'node:url';
import { readPalette, readPercent, readBase, readAccent, paletteSources, PALETTES, MODES, mix, contrast } from './contrast.mjs';

const AA = 4.5;
const NON_TEXT = 3;

// One row per foreground and background pair, with the minimum it must reach.
function rows(mode, pal) {
  const { tokens: source, ramp } = paletteSources(pal);
  const palette = readPalette(source, mode, pal);
  const field = readBase(ramp, mode, '00', pal);
  const tint = readPercent(source, mode, 'callout-tint', pal);
  const selection = mix(readAccent(source, mode, pal), palette.paper, readPercent(source, mode, 'selection-tint', pal));
  const surfaces = { paper: palette.paper, 'section fill': palette['section-fill'], 'quote fill (and inline code)': palette['quote-fill'] };
  const out = [];
  const add = (group, fg, fgHex, bg, bgHex, min) => out.push({ group, fg, fgHex, bg, bgHex, min, ratio: contrast(fgHex, bgHex) });

  for (const [name, label] of [['ink', 'Headings (ink)'], ['text', 'Body text'], ['strong', 'Bold'], ['emphasis', 'Italic'], ['muted', 'Muted text'], ['link', 'Link'], ['link-hover', 'Link, hover'], ['code-ink', 'Inline code']]) {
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
  add('Selection', 'Headings (ink)', palette.ink, 'default selection', selection, AA);
  add('Selection', 'Body text', palette.text, 'default selection', selection, AA);
  add('Selection', 'Muted text', palette.muted, 'default selection', selection, NON_TEXT);
  add('Selection', 'Link', palette.link, 'default selection', selection, NON_TEXT);
  add('Tooltip', 'Tooltip text (paper)', palette.paper, 'tooltip (ink)', palette.ink, AA);
  return out;
}

export function report() {
  const lines = [];
  for (const pal of PALETTES) for (const mode of MODES) {
    if (mode === MODES[0]) lines.push(`### ${pal[0].toUpperCase()}${pal.slice(1)} palette`, '');
    lines.push(`#### ${mode === 'light' ? 'Light' : 'Dark'} mode`, '');
    lines.push('| Group | Foreground | Background | Ratio | Minimum | Result |', '|---|---|---|---|---|---|');
    for (const r of rows(mode, pal)) {
      lines.push(`| ${r.group} | ${r.fg} \`${r.fgHex}\` | ${r.bg} \`${r.bgHex}\` | ${r.ratio.toFixed(2)}:1 | ${r.min}:1 | ${r.ratio >= r.min ? 'pass' : '**fail**'} |`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(report());
}
