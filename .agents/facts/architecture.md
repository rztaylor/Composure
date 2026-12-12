# Architecture

- `src/*.css`: the theme's source partials, concatenated in file-name order by `scripts/build.mjs`. Numeric prefixes set the order. One concern per partial: header, fonts, palette tokens, typography, presets, Reading View adapter, editor (Live Preview and Source) adapter, components (quotes, tables, code, callouts, links, images, properties), app chrome, mobile, print, Style Settings definitions. In use: `00-header`, `10-fonts`, `20-palette`, `30-typography` (heading scale and the mapping of tokens onto Obsidian's variables at the note wrapper), `35-presets` (the Technical, Editorial and Portfolio token sets), `40-reading-view`, `50-editor` (heading adapters for each view), then one partial per element, each holding both views' rules: `60-quotes`, `61-lists`, `62-tables`, `63-code`, `64-links`, `65-misc` (rules, tags, keyboard keys), `66-callouts`, `67-properties`, `68-embeds` (note and block or heading embeds; images and media are separate), `69-rich-content` (Mermaid, math, raw HTML), `70-images` (images, consecutive images, the Portfolio canvas for images and Patchwork blocks, hero, captions), then `80-chrome` (app chrome: Obsidian's interface variables, focus, selection, controls) `85-responsive` (narrow panes and phones: the Markdown leaf as a size container, the note's side padding) and `90-print` (Print and PDF export: white paper, no clipping, page breaks, interactive leftovers hidden; `@media print` scoped to Obsidian's `.print` container), then `95-style-settings` (the optional Style Settings `@settings` YAML block and the heading-treatment token sets). The CSS that acts on a setting sits with the feature it changes: `body.composure-default-*` in `35-presets`, `body.composure-font-*` in `10-fonts`, `--composure-user-line-spacing` / `--composure-user-width-scale` in `30-typography`, `--composure-user-link` in `20-palette`, monochrome callouts in `66-callouts`, the Live Preview paint of heading bands and borders in `50-editor`.
- `src/fonts/`: font files embedded at build time through `url("embed:fonts/<file>")`. Each needs a verified licence recorded in `docs/dev/decisions.md`.
- `theme.css` and `manifest.json` (root): the shipped theme. `theme.css` is generated; never edit it by hand. It is committed because Obsidian's directory reads it from the repository root.
- `scripts/`: `build.mjs` (build and `--check`), `install-to-vault.mjs` (copy into the test vault), `contrast.mjs` (palette parsing and WCAG arithmetic shared with `test/contrast.test.mjs`), `contrast-report.mjs` (prints the contrast tables for the acceptance evidence).
- `test/`: `node --test` checks.
- `composure-test-vault/`: the only vault used for testing. `Fixtures/` holds notes that exercise the theme; `images/` holds fixture images (the owner's photographs, approved for the repository); `media/` holds a generated audio tone and a one-page PDF for embed fixtures. Installed themes and plugins inside it are ignored by git.
- `plugin/` (later): the optional companion plugin, a self-contained TypeScript subproject with its own `package.json`. Nothing in the theme build depends on it.
- `docs/dev/design/mockups/`: the offline design prototype. `docs/dev/design/references/` is private and ignored by git.

## CSS rules

- Use Obsidian's official CSS variables first; add `--composure-*` variables for anything the theme owns.
- Presets set tokens at the note wrapper (the element carrying the `cssclasses` class), never on `body`, so split panes with different notes do not leak. Body-level variables may only provide inherited defaults.
- Style Settings (optional): class settings add classes to `body`; variable settings write `--composure-user-*` on `body` only after a change, read as `var(--composure-user-x, <preset value>)`. A vault default class (`body.composure-default-*`) only redefines inherited tokens on `body` and never selects a note wrapper, so an explicit class always wins (`test/presets.test.mjs`). Setting ids are public from 1.0 (README table).
- Keep specificity low with `:where()`. Scope custom rules to Markdown views.
- Observed DOM, where `cssclasses` land and which official variables exist: `docs/dev/guides/Obsidian-DOM-notes.md`.
- Reading View (`.markdown-preview-view`) and the CodeMirror editor (`.markdown-source-view`) have different DOM; give each its own adapter and verify selectors in the running app.
- No `@import`, no remote `url()`.

## Boundary documents

The repository is small; this file is the boundary document for the theme. `plugin/` gets its own `README.md` when it is created.
