// Reads CSS for the tests: the one place that strips comments, finds rules
// and splits selector lists (COM-100). It understands the CSS this theme
// writes, not all of CSS: no braces inside strings, no `;` inside url().
// Colours and palettes are read by scripts/contrast.mjs, which the contrast
// report shares.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../scripts/build.mjs';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
// The built theme and one source partial (such as 'src/50-editor.css'), without comments.
export const builtCss = () => stripComments(build());
export const partial = (file) => stripComments(readFileSync(join(root, file), 'utf8'));

// Every innermost rule, in order: { selector, body, index }. A rule inside
// @media or a nested block counts; the block around it does not.
export const rules = (css) =>
  [...stripComments(css).matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map((m, index) => ({ selector: m[1].trim(), body: m[2], index }));

// What stands before every `{`, blocks that hold other rules included.
export const preludes = (css) => [...stripComments(css).matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim());

// A selector list split at its top-level commas (selectors nest :is() in :where()).
export const parts = (selector) => {
  const out = [''];
  let depth = 0;
  for (const ch of selector) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) out.push('');
    else out[out.length - 1] += ch;
  }
  return out.map((p) => p.trim());
};

// A declaration's value, and the names of the --composure-* properties a body sets.
export const value = (body, property) => body.match(new RegExp(`${property}\\s*:\\s*([^;]+);`))?.[1].trim();
export const tokens = (body) => [...body.matchAll(/(--composure-[\w-]+)\s*:/g)].map((m) => m[1]).sort();

// The index just after the bracket that closes the one at or after `from`.
export function balanced(s, from) {
  let depth = 0;
  for (let i = from; i < s.length; i++) {
    if (s[i] === '(') depth++;
    else if (s[i] === ')' && --depth === 0) return i + 1;
  }
  throw new Error(`unbalanced: ${s}`);
}

// Rules with one level of CSS nesting resolved: each is its scope (the parent
// rule's selector, or a leading :where() group) and its own target, so a check
// holds however the scope is written. Takes CSS without comments.
export function scopedRules(text, parent = null) {
  const out = [];
  let i = 0;
  while (i < text.length) {
    const open = text.indexOf('{', i);
    if (open < 0) break;
    const selector = text.slice(i, open).replace(/^[^]*;/, '').trim();
    let depth = 1, j = open + 1;
    for (; depth; j++) depth += text[j] === '{' ? 1 : text[j] === '}' ? -1 : 0;
    const inner = text.slice(open + 1, j - 1);
    if (/\{/.test(inner)) out.push(...scopedRules(inner, selector));
    else if (parent) out.push({ scope: parent, target: selector.replace(/^&\s*/, ''), body: inner });
    else {
      const end = selector.startsWith(':where(') ? balanced(selector, 6) : 0;
      out.push({ scope: selector.slice(0, end), target: selector.slice(end).trim(), body: inner });
    }
    i = j;
  }
  return out;
}
