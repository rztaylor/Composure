# Implementation architecture

## Repositories and build
Theme repository: manifest.json, theme.css, screenshot.png, README.md, LICENSE (choose with owner), optional src/ token and component CSS plus deterministic build script. Produce single theme.css for releases. Use official CSS variables first (`--font-text-theme`, `--font-text-size`, heading variables, background/text/border variables); verify current variable names against docs. Keep selectors low specificity, scope custom rules to Markdown views and note classes. Separate palette, typography, presets, view adapters, components, mobile and print. No external runtime assets. Verify font licences before bundling; no fonts supplied here. Choose minimum Obsidian version after testing actual APIs and CSS, not arbitrarily. Theme manifest/release follow current official guidelines; attach theme.css and manifest.json to matching tagged GitHub release, provide screenshot. Optional companion plugin in separate repository or separately packaged subproject; build TypeScript against public obsidian API, use standard sample plugin tooling.

## Persistence contract
Use native `cssclasses` list in front matter. Exactly one recognised class is expected; a note with none is Everyday, the plain default, which has no class and no vault-wide setting (COM-92).

```yaml
---
cssclasses:
  - composure-technical
  - my-unrelated-class
---
```

Recognised classes: `composure-technical`, `composure-editorial`, `composure-portfolio`. No secondary `style` property needed. Absent class is the vault's default note style (COM-126): Everyday unless `body.composure-default-<style>` names another; `composure-everyday` keeps a note Everyday. Unknown classes untouched. For multiple recognised classes use a deterministic fallback in CSS (proposed priority Portfolio > Technical > Editorial), indicate conflict in selector if installed and repair only on explicit selection. Manual property edits work without plugin. Style classes survive sync and theme change. Per-note choice follows the file. No automatic migration or mass writes.

Implement defaults and per-note tokens at note wrapper scope, not body; body defaults can provide inherited variables but explicit preset always wins. Verify where Obsidian applies cssclasses in Reading View and CM6 Live Preview/Source Mode; inspect DOM using dev tools. Do not assume `.markdown-preview-view` and `.markdown-source-view` have identical structures or that filename title inherits note-level tokens automatically. Use scoped adapters, `:where()` to minimise specificity, test split panes with different notes, embeds and popouts. Use native CSS vars for shared heading metrics and actual rendered elements for rules/shading. CM6 heading lines wrap and have active Markdown syntax; don't replace editor text, don't break caret, folding, selection, or line wrapping. Source Mode should stay functional, may be less styled than Live Preview. Do not use global active-note classes on body.

## Optional selector plugin
Toolbar action (small layout icon, optional current style label; native menu). Choices: Everyday (removes the style class), Technical, Editorial, Portfolio; Composure Companion has separate Style and Width buttons since CCP-31. Checkmark the choice in effect (Everyday for a note without a style class); show effective default width where known. Context menu and command palette alternatives, useful on mobile when toolbar space limited. Use accessible label/tooltip, keyboard focus and touch target. Show only for Markdown views, optionally only when Composure active; generic future version may support configured presets with class lists. Use supported view actions if available; verify lifecycle, avoid monkey-patching private UI APIs. If per-leaf toolbar injection is not cleanly supported, ship command palette and file menu first. Theme alone remains fully useful.

Use `FileManager.processFrontMatter` for writes. Capture the specific TFile of the originating view when menu opens; never write whatever note happens to be active after await. Guard deleted/renamed files and read-only or failed writes; notify on failure, no false success. Update after metadata event, no write when merely viewing. Register events with plugin cleanup; no polling, no global layout mutation, no network. Handle panes showing same file and changes made externally; remove actions and listeners on unload. Do not read or alter unrelated properties. YAML serialization may reformat front matter/comments; test and disclose. If malformed or unsupported cssclasses type, do not silently overwrite. Accept native list and legacy scalar where safely supported; verify legacy formats in actual Obsidian. Preserve unrelated values and ordering.

Illustrative TypeScript core (not production-tested):
```ts
const known = new Set(['composure-technical', 'composure-editorial', 'composure-portfolio']);
async function setPreset(app: App, file: TFile, preset: 'technical'|'editorial'|'portfolio'|'default') {
  await app.fileManager.processFrontMatter(file, fm => {
    const raw = fm.cssclasses;
    if (raw != null && typeof raw !== 'string' &&
        !(Array.isArray(raw) && raw.every(v => typeof v === 'string'))) {
      throw new Error('Unsupported cssclasses value; edit Properties first.');
    }
    // Confirm scalar compatibility against installed Obsidian; whitespace-separated legacy tokens only.
    const list: string[] = Array.isArray(raw) ? raw : typeof raw === 'string' ? raw.trim().split(/\s+/).filter(Boolean) : [];
    const next = list.filter(c => !known.has(c));
    if (preset !== 'default') next.push(`composure-${preset}`);
    if (next.length) fm.cssclasses = next;
    else delete fm.cssclasses;
  });
}
```
Add no-op detection (before write where safe), error handling, conflict indication, validation and tests. Default choice removes only owned classes. Do not erase legacy `cssclass` property automatically. Potential generic preset manager or folder defaults later; no implicit edits on opening notes. If generic plugin evolves, keep configuration separate from theme and allow multiple non-conflicting classes per preset; explicit ownership set per preset family.

## Milestones
1. Establish a test vault, record Obsidian versions, compare screenshots and fonts; implement palette and typographic hierarchy in both modes.
2. Add three preset scopes and view adapters; use fixture notes to establish parity and mobile layouts.
3. Polish tables, callouts, code, metadata, images, Patchwork compatibility and UI; accessibility and print audit.
4. Add optional settings for default and font, then advanced settings only if needed. The theme publishes them as a settings contract and the companion plugin applies them (COM-82). Test with no plugin.
5. Publish theme after acceptance. Separately prototype selector with public APIs and unit tests for persistence. Release independently once stable.

Do not treat the HTML prototype as drop-in Obsidian CSS; it illustrates design, not Obsidian DOM structure. Prefer a minimal initial release over a huge settings surface.
