# Obsidian DOM notes

Observed in Obsidian 1.15.1 (macOS, Electron 43, Chromium 150) with the test vault, December 2026, by reading the live DOM and computed styles through `obsidian eval`. Recheck after Obsidian updates; class names here are observations, not a documented API. What differs in 1.16.2 is in "Obsidian 1.16.2 (COM-122)" at the end; the rest was not read again there.

## A Markdown leaf

```
div.workspace-leaf
  div.workspace-leaf-content
    div.view-header …
    div.view-content
      div.markdown-source-view.cm-s-obsidian.mod-cm6[.is-live-preview][.is-readable-line-width][.is-folding][.show-properties]
      div.markdown-reading-view
        div.markdown-preview-view.markdown-rendered[.is-readable-line-width][.allow-fold-headings][.allow-fold-lists][.show-properties]
```

Both views exist in the DOM at once; the inactive one is hidden. Mode classes (`.theme-light`, `.theme-dark`) are on `body`.

## Where `cssclasses` land

The note's `cssclasses` values are added to **both** view roots of the leaf:

- Live Preview and Source Mode: `div.markdown-source-view` (alongside `.is-live-preview` in Live Preview only).
- Reading View: `div.markdown-preview-view` (the child of `.markdown-reading-view`).

They are never put on `body` or the leaf. So the note wrapper for presets is `.markdown-source-view` or `.markdown-preview-view`, and the theme maps its tokens onto Obsidian's variables on those same elements (`src/30-typography.css`).

## Reading View

```
div.markdown-preview-view.markdown-rendered
  div.markdown-preview-sizer.markdown-preview-section      max-width: var(--file-line-width) when readable line length is on
    div.markdown-preview-pusher
    div.mod-header.mod-ui
      div.inline-title                                     the filename title (contenteditable)
      div.metadata-container                               properties, when shown
    div.el-h1 > h1[data-heading] > span.heading-collapse-indicator + text
    div.el-p > p
    div.el-h2 > h2 …
```

Every block is wrapped in a `div.el-*`. Headings are real `h1`–`h6` elements; the collapse arrow is a span inside the heading. Obsidian's own spacing rules:

- `h1…h6 { margin-block: var(--p-spacing) }`.
- A heading after `p`, `pre`, `table`, `ul`, `ol` or a blockquote (matched through the `.el-*` wrappers) gets `margin-top: var(--heading-spacing)`.
- `p`, lists and tables use `margin-block: var(--p-spacing)`. Margins collapse through the `.el-*` wrappers.

## Live Preview and Source Mode (CodeMirror 6)

```
div.markdown-source-view.mod-cm6
  div.cm-editor
    div.cm-scroller
      div.cm-sizer                                         max-width: var(--file-line-width)
        div.inline-title
        div.metadata-container
        div.cm-contentContainer
          div.cm-content.cm-lineWrapping                   (max-width: var(--file-line-width))
            div.cm-line.HyperMD-header.HyperMD-header-2
              div.cm-fold-indicator > div.collapse-indicator
              img.cm-widgetBuffer …
              span.cm-header.cm-header-2  Heading text
            div.cm-line  (a blank source line is <div class="cm-line"><br></div>)
        div.embedded-backlinks
```

- Each heading is one `.cm-line` with `.HyperMD-header` and `.HyperMD-header-N`; text is in `span.cm-header-N`. When the caret is on the line it also gets `.cm-active` and the `#` markers appear as `span.cm-formatting-header`.
- Obsidian sizes heading lines from the `--hN-*` variables (size, weight, line height, letter spacing, variant, style, colour), so variables reach both views.
- `.markdown-source-view.mod-cm6 .cm-line { padding: 0 }` (specificity 0,3,0) zeroes line padding: a theme rule that pads a heading line must match that specificity and come later.
- `.cm-s-obsidian .cm-line.HyperMD-header { padding-top: var(--p-spacing) }`; a blank line plus heading after a heading gets `padding-top: 0`.
- Source Mode sets `--p-spacing: 0rem` on `.markdown-source-view:not(.is-live-preview)`.
- Source lines keep the blank lines of the Markdown, so vertical rhythm differs from Reading View unless compensated. Composure pads heading lines by `--heading-spacing` minus one body line.
- A border and padding on the `.cm-line` itself left caret placement, selection, folding (`editor:toggle-fold`) and wrapping working in testing. Avoid transforms and positioning on lines.

Text colour and emphasis (COM-130, 1.16.2): `.markdown-preview-view` has `color: var(--text-normal)`, but `.markdown-source-view` has no colour of its own and inherits the one resolved on `body`, so a `--text-normal` set on the note views reaches Live Preview's text only with a `color` beside it. `strong` and `.cm-strong` compute their weight from `--font-weight` plus `--bold-modifier` (200), not from `--bold-weight`. In a Live Preview quotation every span also has `.cm-quote`, whose colour (`--blockquote-color`) wins over `--bold-color` and `--italic-color`.

## The opening of a note (COM-95)

How Editorial finds its first body block (Obsidian 1.15.1):

- **Reading View:** the sizer's children are `.markdown-preview-pusher`, `.mod-header` (inline title, properties), then `.el-pre.mod-frontmatter.mod-ui` when the note has front matter, then one `.el-*` per block. A paragraph with a soft line break is one `p` with a `br` child. The first blocks can be lazily removed when a long note is scrolled; the first body block's selector then matches nothing, never a later paragraph (checked by scrolling a long note to the end).
- **Live Preview:** `.cm-content`'s first child is a bare `div[contenteditable=false]` (the front matter widget) when there is front matter, then `.cm-line`s; a blank line is `.cm-line > br`. Lines carry `HyperMD-*` classes for headings, lists, quotes, callouts, code, tables and math; a break is `div.hr.cm-line > br + hr`; callouts, tables, math and HTML render as `.cm-embed-block` widgets, a note embed as `div.internal-embed.markdown-embed`, an image line as a `.cm-line` containing `.internal-embed`. While the cursor reveals a widget's source, the source lines have the classes above (`.cm-formatting-embed`, `.cm-hmd-html-begin`, `.cm-comment-start` for the plain-looking ones). A soft-broken paragraph is two plain `.cm-line`s, indistinguishable from two paragraphs without a blank line. A table cell being edited is a nested CodeMirror (`.table-cell-wrapper .cm-scroller > .cm-content`, without `.cm-contentContainer`).
- **Embeds and hover previews** contain a full `.markdown-preview-view` with its own sizer, `.mod-header` and `.mod-frontmatter`, so first-block selectors must exclude `.markdown-embed *`.
- **Print:** `.print > .markdown-preview-view > [h1] + .mod-frontmatter + div…`, one plain `div` per block (see the print DOM below); an Editorial note always has front matter (its `cssclasses`).
- Obsidian's Live Preview `hr` is a flex item (`.markdown-source-view.mod-cm6 hr { flex: 1 0 0; margin: 0 }`), so a short rule needs `max-width`, not `width`.

## Inline title

`div.inline-title` (contenteditable) is the first child of `.mod-header` in Reading View and of `.cm-sizer` in the editor. It inherits from the view root, so tokens set on the note wrapper reach it. Its type comes from `--inline-title-*` variables. It is shown when `body.show-inline-title` is present.

## Embeds

- A note embed (`![[Note]]`) is `.internal-embed.markdown-embed.inline-embed` (a `span` in Reading View, a `div` widget in Live Preview) containing `div.markdown-embed-title`, `div.markdown-embed-content`, and `div.markdown-embed-link`.
- Inside `.markdown-embed-content` is a full `div.markdown-preview-view.markdown-rendered` with its own `.markdown-preview-sizer`, rendered in Reading View style even inside Live Preview.
- That inner `.markdown-preview-view` carries **the embedded note's own** `cssclasses`. A heading-section embed (`![[Note#Heading]]`) carries none.
- Images embed as `span.internal-embed.media-embed.image-embed > img`.

Without intervention, an embed with its own recognised class would use its own preset while an embed without one would inherit the host's tokens (custom properties inherit through the embed). Composure therefore ignores a recognised class on a wrapper nested inside another wrapper, so every embed inherits the host's presentation (decision log, COM-3). Its readable-width class is absent, so embeds fill their container. The same nesting holds in Live Preview: the embed is a block widget (`div.internal-embed.markdown-embed`, a direct child of `.cm-content`) containing a Reading-View-style `.markdown-preview-view`.

Hover previews (page preview popovers) are `body > .popover.hover-popover > .markdown-embed > .markdown-embed-content > .markdown-preview-view`, carrying the linked note's own `cssclasses`. They are not inside a note wrapper, so they keep the linked note's own presentation (measured: a Portfolio note previewed from a Technical note shows line height 1.7). The popover element is reused per hover parent; tests must hide it (`view.hoverPopover.hide()`) before hovering another link.

## Split panes and switching notes

Each leaf has its own pair of wrappers. Opening another file in a leaf replaces the `cssclasses` on that leaf's wrappers (old classes removed), and the other leaf is untouched. Measured in a vertical split (Portfolio | Technical, then each pane switched to the other preset): line height, measure, rules and band follow each pane's own note.

## Readable line length

The setting (`app.vault.getConfig('readableLineLength')`) adds `is-readable-line-width` to both wrappers. With it on, Obsidian limits `.markdown-preview-sizer`, `.cm-sizer`, `.cm-content` and every `.cm-line` with `max-width: var(--file-line-width)` (selector `.markdown-source-view.mod-cm6.is-readable-line-width .cm-content, … .cm-line`, specificity 0,4,0). With it off the class is absent and nothing is limited. Embedded `.markdown-preview-view` never carries it.

## Live Preview layout constraints

- `.markdown-source-view.mod-cm6 .cm-content > * { margin: 0 !important }`: no margins on lines or block widgets, so an element cannot be centred or pulled outwards by margins at that level. Margins on an element inside a line (for example the image embed) work.
- Heading lines carry the heading font size on the `.cm-line` itself (an H2 line computes `font-size: 32px`), so `ch` and `em` on a heading line resolve against the heading size.
- The fold arrow is `.cm-fold-indicator` (relative, zero width) at the start of the line's content with `.collapse-indicator` absolutely positioned 15px to its left, so line padding moves it with the text. In Reading View the arrow is `span.heading-collapse-indicator` inside the heading with `margin-inline-start: -22px`.
- List lines indent with `padding-inline-start` and a negative `text-indent` (for example 21px), so a theme must not set `padding-inline` on ordinary lines.
- An image embed is `div.cm-line > img.cm-widgetBuffer + div.internal-embed.media-embed.image-embed + img.cm-widgetBuffer` (`display: inline-flex`). A table is `div.cm-embed-block.cm-table-widget`, a direct child of `.cm-content`, about 32px wider than the content because of its edit handles.
- `.cm-scroller` is `display: flex`, `position: relative`, padded by the file margins (32px observed); its children are `.cm-sizer` and the cursor and selection layers (absolutely positioned). Making it an inline-size container (`container-type: inline-size`) left caret, selection and click mapping working in testing.
- CodeMirror's height map matched the DOM height of a padded, wrapped H2 line exactly (150px), and `posAtCoords` inside the band returned the heading line.
- Obsidian's `app.css` (1.15.1) pads every heading line with `padding-top: var(--p-spacing)` (`.cm-s-obsidian .cm-line.HyperMD-header`) and removes it from a heading that follows another heading across one blank line: `.cm-s-obsidian .cm-line.HyperMD-header + .cm-line:not(.HyperMD-header):has(> br:only-child) + .cm-line.HyperMD-header { padding-top: 0 }` (0,8,1), more specific than a theme's per-level heading rules. A blank line is `div.cm-line > br`; a `---` break is `div.hr.cm-line[contenteditable=false] > br + hr` while the cursor is elsewhere (COM-93).

## Elements (COM-4)

Observed with the `Fixtures/Elements*.md` notes.

### Quotations

- Reading View: `div.el-blockquote > blockquote`, nested quotes as `blockquote blockquote`. Obsidian: `border-inline-start: var(--blockquote-border-thickness) solid var(--blockquote-border-color)`, `background-color: var(--blockquote-background-color)`, `padding-inline-start: var(--size-4-6)`, no vertical padding; `> :first-child` / `> :last-child` lose their margins.
- Live Preview: one `div.cm-line.HyperMD-quote.HyperMD-quote-N` per source line, carrying an **inline style** `text-indent: -Xpx; padding-inline-start: Xpx` where X is the width of the `> ` prefix (12px for `> ` at 16px, 8px for a bare `>`, 25px at level 2). The prefix is `span.cm-formatting-quote` with a transparent `>`; deeper levels add `span.cm-blockquote-border` (inline-block) whose `::before` draws that level's rule. The level-1 rule is the line's own `::before` (absolute, `inset-inline-start: 0`, top and bottom 0). Background from `--blockquote-background-color`, style from `--blockquote-style` (not `--blockquote-font-style`, which only Reading View reads).
- There is no class for the first or last line of a quote; `:not(.HyperMD-quote + .HyperMD-quote)` and `:not(:has(+ .HyperMD-quote))` select them. Vertical padding on those lines and a transparent start border on every quote line kept CodeMirror's height map equal to the DOM height (81px, and 124px after an edit in Portfolio) and `posAtCoords` round-tripping.

### Lists and tasks

- Reading View: `ul.has-list-bullet > li`, indent from the list's margin (29px at level 1); task items `li.task-list-item[.is-checked] > input.task-list-item-checkbox`.
- Live Preview: `.cm-line.HyperMD-list-line.HyperMD-list-line-N[.HyperMD-task-line]` with an inline `text-indent` / `padding-inline-start` (21px for `- `, 31px for `1. `, 30px for a task, plus 36px per level). The bullet sits closer to the text and the first level is less indented than in Reading View. That is Obsidian's own geometry (same in the default theme); Composure leaves it, since changing the marker width would desynchronise the inline hanging indent.
- Variables: `--list-marker-color`, `--list-bullet-radius`, `--list-bullet-size`, `--list-spacing`, `--list-indent`, `--checkbox-radius`, `--checkbox-size`, `--checkbox-color`, `--checkbox-border-color`, `--checkbox-marker-color`, `--checklist-done-color`, `--checklist-done-decoration`.

### Tables

- Reading View: `div.el-table > table` (the `.el-table` wrapper already has `overflow: auto`). Cells: `padding: var(--size-2-2) var(--size-4-2)` and a full `border` from `--table-border-*`; first/last column and last row borders have their own width variables.
- Live Preview: `div.cm-embed-block.cm-table-widget.markdown-rendered > div.table-wrapper > table.table-editor`. The widget scrolls (`overflow: auto`); a 10-column table measured 1226px inside a 796px widget. Cells have `padding: 0`; the padding is on `div.table-cell-wrapper` inside each cell (selector `.markdown-source-view.mod-cm6 .cm-table-widget .table-cell-wrapper`, 0,3,0). Because the widget carries `.markdown-rendered`, Reading View's cell rules reach it too. Clicking a cell (or putting the selection inside the table's source) opens a nested CodeMirror editor in the cell; `document.activeElement` is then that `.cm-content`, not the note's.
- Alignment from `:---:` / `---:` is an `align` attribute in both views, mapped to `text-align` by Obsidian.
- No `--table-cell-padding` variable exists in 1.15.1.
- Live Preview row and column controls: each first cell holds `div.table-row-drag-handle` beside `div.table-cell-wrapper`; `div.table-row-btn` and `div.table-col-btn` are siblings of the table inside `div.table-wrapper`, which is `display: block` and exactly as wide as the table (so centring a table means centring the wrapper).
- Obsidian's own table variables used by the theme's table classes (COM-67): `--table-row-alt-background` (and `-hover`), `--table-white-space`, `--table-text-size`.
- A Bases table view (a `base` code block; 1.15.1) is not a `<table>`: `div.bases-embed > div.bases-view > div.bases-thead > div.bases-tr > div.bases-td`, then `div.bases-table-container > div.bases-table > div.bases-tbody > div.bases-tr > div.bases-td > div.bases-table-cell`. Rows are virtualised: `position: absolute`, 30px high, `display: flex`; cells are `white-space: nowrap`. Variables include `--bases-table-font-size`, `--bases-table-column-border-width`, `--bases-table-row-border-width`, `--bases-table-border-color` and `--bases-table-row-height`.

### Code

- Reading View: `div.el-pre > pre.language-x > code.language-x.is-loaded` plus `button.copy-code-button` (an icon-only `<button>` with no text and no `aria-label`). Prism tokens (`.token.keyword` …) take `--code-*` variables. `pre` is `white-space: var(--code-white-space)` (pre-wrap) and `overflow-x: auto`, but `code[class*="language-"]` hard-codes `white-space: pre-wrap`. The copy button is `display: none` until `pre:hover`, which also removes it from the keyboard order.
- `--code-size` is `var(--font-smaller)` = `.875em`, relative: code inside the 16px `pre` is 14px, but the lines' spacing comes from the `pre`'s 16px strut (26.4px at 1.65) unless the `pre` itself takes the code size.
- Live Preview: every code line is `.cm-line.HyperMD-codeblock.HyperMD-codeblock-bg` (first and last are the fence lines, `-begin` / `-end`), with CodeMirror token classes (`.cm-keyword`, `.cm-string`, `.cm-def`, `.cm-comment` …) mapped to the same `--code-*` variables. Lines wrap (`.cm-lineWrapping`); horizontal scrolling per block is impossible because each line is a separate block in the editor. The language label `span.code-block-flair[aria-label="Copy"]` (absolute, top right) copies on click; it is not focusable. It sits inside the opening fence line (`.HyperMD-codeblock-begin`, 21px at 14px code), `top: 6px; right: 6px`, padding `var(--size-4-1) var(--size-4-2)`, `font-size: var(--font-ui-smaller)`: 26px tall on desktop and 27px on the emulated phone, so it always reaches into the first code line (defect D4). Obsidian removes the label while the caret is in the block and shows the fence text instead.
- Inline code: `code` in Reading View, `span.cm-inline-code` (plus `.cm-formatting` backtick spans when the caret is near) in Live Preview; both use `--code-normal` for colour, so a distinct inline colour needs its own rule.

### Links, tags, footnotes, rules

- Internal: `a.internal-link[.is-unresolved]` in Reading View; `span.cm-hmd-internal-link > [span.is-unresolved >] span.cm-underline` in Live Preview (`.is-unresolved` wraps the underline span, it is not on the outer span). External: `a.external-link` with a background-image arrow; in Live Preview the arrow is the hidden URL span `span.cm-url.external-link`. Bare URLs are `a.external-link` / `span.cm-url`.
- Tags: `a.tag` (focusable link, `href="#tag"`) in Reading View; in Live Preview a run of `span.cm-hashtag` with `-begin` / `-end` spans carrying the start and end borders. Both read `--tag-*` (background, border width and colour, radius, padding, colour, size).
- Footnotes: Reading View `sup.footnote-ref > a.footnote-link` and a final `section.footnotes` (an `hr`, then an `ol`); Live Preview keeps `[^1]` as small text and the definitions as `.cm-line.HyperMD-footnote`.
- `hr`: Reading View `div.el-hr > hr` (border-top from `--hr-thickness`, `--hr-color`, margin 2rem); Live Preview `div.cm-line.hr` (flex) containing an `hr`.

### Measure units in Live Preview

Custom properties are substituted unresolved, so `--file-line-width: min(78ch, 800px)` resolved `ch` again on every `.cm-line` in that line's own font: code lines (14px monospace) were limited to 657px while prose lines were 764px. Composure registers `--composure-measure` as a `<length>` (`@property`), so the measure computes to pixels once at the note wrapper; code and prose lines now both measure 764px.

## Callouts, properties, embeds, rich content (COM-5)

Observed with `Fixtures/Callouts and embeds*.md`, `Fixtures/Properties.md` and `Fixtures/Embed source.md`.

### Callouts

- Reading View: `div.el-div > div.callout[data-callout][data-callout-fold] > div.callout-title (div.callout-icon > svg, div.callout-title-inner, [div.callout-fold]) + div.callout-content`. Collapsible callouts get `.is-collapsible`, folded ones `.is-collapsed` (content `display: none`).
- Live Preview: `div.cm-embed-block.cm-callout > div.markdown-rendered > div.callout`, a direct child of `.cm-content`, plus `div.embed-actions > div.edit-block-button`. The same `div.callout` markup, so `.markdown-rendered .callout` covers both views. With the caret inside, the widget becomes `.cm-line.HyperMD-quote.HyperMD-quote-N`, most lines also `.HyperMD-callout`; no line carries the callout type.
- Colours in 1.15.1 are hex variables (`--callout-default`, `--callout-info`, `--callout-todo`, `--callout-important`, `--callout-warning`, `--callout-summary`, `--callout-tip`, `--callout-success`, `--callout-question`, `--callout-fail`, `--callout-error`, `--callout-bug`, `--callout-example`, `--callout-quote`), not RGB triplets. `.callout[data-callout=…]` sets `--callout-color` from them; the background is `color-mix(in oklch, var(--callout-color) 10%, transparent)` with `mix-blend-mode: var(--callout-blend-mode)`, the border `color-mix(… var(--callout-border-opacity) …)`.
- Other variables: `--callout-border-width`, `--callout-border-opacity`, `--callout-padding`, `--callout-radius`, `--callout-blend-mode`, `--callout-title-color` (inherit, so the title takes `--callout-color`), `--callout-title-padding`, `--callout-title-size`, `--callout-title-weight`, `--callout-content-padding`, `--callout-content-background`. No `--callout-icon-size`.
- Live Preview sets `.markdown-source-view.mod-cm6 .callout { margin: 0 }`; nested callouts get `margin: 1em 0` there and `margin-top: 20px` in Reading View.
- Reading View gives a heading its section gap only after `.el-p`, `.el-pre`, `.el-table`, `.el-ul`, `.el-ol` and `.el-blockquote`; callouts, block math and raw HTML `div`s are all `.el-div`, `details` is `.el-details`, Mermaid is `.el-pre > div.mermaid`.

### Properties

- `div.metadata-container[data-property-count] > div.metadata-properties-heading (div.collapse-indicator + div.metadata-properties-title) + div.metadata-content > div.metadata-properties > div.metadata-property[data-property-key] (div.metadata-property-key > span.metadata-property-icon + input.metadata-property-key-input) + div.metadata-property-value[data-property-type]`, then `div.metadata-add-button`. Same markup in both views (inside `.mod-header` in Reading View, `.cm-sizer` in the editor).
- List and tag values are `div.multi-select-container > div.multi-select-pill`; tag pills read `--tag-*` through `--pill-*` (`.metadata-property-value[data-property-type="tags"] .multi-select-pill`).
- `.markdown-preview-view .metadata-container` / `.markdown-source-view …` are translated `-4px` (`var(--size-4-1)`) towards the start, to line up the icons with the text.
- Folding (1.15.1): `.metadata-container.is-collapsed` plus an inline `display: none` on `.metadata-content` (so a theme's `display` on the content does not unfold it); `.metadata-container.is-collapsed .metadata-property { display: none }` as well. `.metadata-container` is a size container named `metadata` (`container: metadata / inline-size`); below 250px Obsidian stacks key over value.
- Controls (COM-97): the type icon (`.metadata-property-icon`) opens the property menu (Property type, Cut, Copy, Paste, Remove; DOM `.menu` only with `nativeMenus` false); there is no rename item: the key input renames, with a suggestion list of the vault's property names that Return accepts (Escape closes it first). Right-click on a key opens no menu. A date input's picker indicator is drawn at its start; Tab moves between its day, month and year, and Return commits the value. Tab from the heading visits each `.metadata-property` row (tabindex 0) in order, then Add property; Tab from a key input goes to its value, then the next row. In Reading View the Properties stay editable and save to the file (read the file, not `view.editor`, to check).
- Variables: `--metadata-*` (background, padding, border, divider, gap, label font, size, colour and width, input font, size, colour, height and padding, property radius, hover and focus shadows) and `--pill-*`. Properties inside an embed are hidden by Obsidian (`.inline-embed … .metadata-container { display: none }`).

### Embeds

- `--embed-border-start`, `--embed-border-end`, `--embed-border-top`, `--embed-border-bottom`, `--embed-padding`, `--embed-background`, `--embed-max-height` (4000px) apply to note embeds. Default start border: 2px in the accent colour.
- `.markdown-embed-link` (open-link button) is absolutely positioned top end (4px) over the content; without end padding, the last word of a block embed runs under it.

### Bases

Checked in 1.15.1 (COM-96), in both views. Every Bases view in a note carries `.bases-embed`. An embedded `.base` (`![[x.base#View]]`) is `span.internal-embed.bases-embed` inside a paragraph in Reading View and `div.internal-embed.bases-embed` directly in `.cm-content` in Live Preview. A ```` ```base ```` code block is `div.block-language-base.bases-embed`: in `div.el-pre` in Reading View, and in `div.cm-preview-code-block.cm-embed-block.markdown-rendered.cm-lang-base` in Live Preview. Inside are `.bases-header`, `.bases-search-row`, `.bases-error` and `.bases-view` (tables: `.bases-td`, `.bases-table-header-label`; cards: `.bases-cards-line`, `.bases-cards-label`). Obsidian's Bases CSS sets sizes (`--bases-table-font-size`, `--font-ui-*`) but no font-family, so the view inherits the note's font unless a theme sets one.

### Rich content

- Mermaid in 1.15.1 renders through `div.mermaid` with its own `--pele-*` variables, fed from documented-looking `--mermaid-*` variables (`--mermaid-background`, `-text-color`, `-muted-color`, `-line-color`, `-surface`, `-surface-alt`, `-border-color`, `-accent`, `-radius`, `--mermaid-color-1…8`). Edge labels are filled with `--mermaid-background`.
- Math: `mjx-container` inside `div.math` (block) or inline; Live Preview `.math-block`. Inherits the text colour.
- Raw HTML in Live Preview is rendered outside `.markdown-rendered`, so `mark` there takes the browser default unless a rule targets the editor.
- Search: Reading View draws `.search-highlight > div` boxes (2px `--text-normal` at 0.3 opacity; the active one 3px `--text-accent`). Live Preview marks only the active match, `span.obsidian-search-match-highlight` (3px `--text-accent` box shadow).
- Backlinks in document: command `backlink:toggle-backlinks-in-document` (a toggle of the Backlinks core plugin); footer `div.embedded-backlinks` after the content in both views.

## Images (COM-6)

Observed with `Fixtures/Images*.md`, the travel journals and `Fixtures/Patchwork*.md` in Obsidian 1.15.1.

### Obsidian's own images

- Reading View: `div.el-p > p > span.internal-embed.media-embed.image-embed[src][alt] > img`. Images on consecutive source lines share one `p` with a `<br>` between embeds; images on one source line share one `p` separated by a space text node. A `<figure>` in raw HTML renders as `div.el-figure > figure`.
- The text after the pipe becomes the alt attribute in both views (`![[a.jpg|hero]]` → `alt="hero"`); a number becomes `width` (`|300`), `WxH` becomes `width` and `height`. A sized wikilink embed in Live Preview has no `alt`.
- Live Preview: `div.cm-line > img.cm-widgetBuffer + div.internal-embed.media-embed.image-embed(.no-hover-actions)[alt] > div.image-wrapper > img + div.image-resize-corner, div.embed-actions` + a trailing `img.cm-widgetBuffer`, one line per source line. `.cm-line > .image-embed` is `position: relative; display: inline-flex`, `.cm-content .image-embed` is `width: fit-content`. Making the embed a block pushes each widget buffer onto its own line box (+54px per image line): keep inline-flex. An embed wider than the line wraps the trailing buffer unless the line is `white-space: nowrap`.
- Native image CSS: `.internal-embed img { border-radius: var(--image-radius) }` (4px), raised to 8px on `.image-embed.is-selected` / `.has-active-menu` in a focused editor; Live Preview `.image-wrapper img:not([width]) { width: 100% }`; Reading View `img { max-width: 100% }`. No image filter in dark mode.
- Raw HTML in Live Preview: `.cm-content > div.cm-html-embed.cm-embed-block > figure`, outside `.markdown-rendered`.
- Audio, video and PDF embeds are `.internal-embed.media-embed` / `.pdf-embed`, not `.image-embed`.

### Editing an image in Live Preview

- In 1.15.1 putting the caret on an image line does not reveal its source. The source appears when the selection is inside the link (for example after the edit button or arrow keys into the link): the line becomes text spans (`cm-formatting-embed`, …), Obsidian inserts `div.cm-image-reveal-gap` (a block reserving the previous embed's height) and shows the image in `div.cm-image-reveal-tooltip.cm-tooltip`, a child of `.cm-editor` (outside the scroller), holding `.image-embed > .image-wrapper > img[style="max-width: …px"]`.
- With several embeds on one line the reveal adds `span.cm-image-reveal-spacer` elements as high as the images; the layout is the same in the default theme.

### Patchwork (local build)

- Gallery, Reading View: `.el-p > div.patchwork-gallery.patchwork-captions-under > div.patchwork-row > div.patchwork-cell > span.image-embed > img + span.patchwork-sr-only + div.patchwork-cell-caption`. Live Preview: `.cm-content > div.patchwork-gallery` (a block widget; cells hold bare `img`, plus a toolbar).
- Collage: `.el-div > div.callout.patchwork-collage-callout[data-callout^="collage"] > .callout-content > div.patchwork-collage > div.patchwork-collage-band > div.patchwork-collage-cell`; in Live Preview inside `div.cm-embed-block.cm-callout > div.markdown-rendered`. The callout's padding is `var(--patchwork-block-margin, 14px) 0` and its title is hidden.
- Floated picture: `span.image-embed.patchwork-float.patchwork-float-right` (`div` in Live Preview) with `--patchwork-float-width` and `width: … !important`. Centred: `.patchwork-center.patchwork-captioned` with `div.patchwork-single-caption.is-under`. Cropped: `.patchwork-crop`. `patchwork: false` in the frontmatter adds `.patchwork-off` to the `.el-*` blocks.
- Radius `--patchwork-radius` (8px) on galleries, collages and Reading View floats; captions 13px in the muted text colour. Patchwork's stylesheet loads before the theme's.
- Measured (window 1414px, pane 1399px, sidebar collapsed; default theme forced to the same 764px measure): gallery cells, collage cells (template `collage-3g` 176/396/176 × 270, gaps 8px; callout 298px tall), float (290px wide at x=474) and centred picture (360px at x=202, caption 13px) identical with Composure in Editorial, both views. In Portfolio Composure gives galleries and collages the canvas (1035px in this pane); Patchwork lays them out again and the cells match the default theme at a 1035px measure. The lightbox (`div.patchwork-lightbox`, full window) opens and is legible with Composure in light and dark.

## App chrome, focus and narrow panes (COM-7)

Observed in Obsidian 1.15.1 on macOS, desktop and with mobile emulation (`dev:mobile on`, which is not a real device).

### Chrome variables

- Many chrome variables are set on `.mod-macos` (a body class, specificity 0,1,0): `--corner-shape: superellipse(1.33)` (squircle corners; also `--tab-corner-shape`, `--menu-corner-shape`, `--tooltip-corner-shape`, `--input-corner-shape`, `--button-corner-shape`, `--search-input-corner-shape`), `--input-radius`, `--clickable-icon-radius`, `--modal-radius: var(--radius-xl)`, `--search-input-radius: 100px`, `--tab-radius`, `--input-shadow: none`, `--interactive-normal` and `--interactive-hover` set to the border colour, `--scrollbar-thumb-bg: gray`, toggle and slider sizes. `.is-mobile`, `.is-phone` and `.is-tablet` set their own. A theme's `body { }` (0,0,1) loses to them; Composure uses `body:is(.theme-light, .theme-dark)` (0,1,1).
- Neutral greys come from `--color-base-00` … `--color-base-100` on `.theme-light` / `.theme-dark` (pure greys: `#ffffff` … `#222222` light, `#1C1C1C` … `#dadada` dark). `--background-modifier-form-field`, `--background-modifier-border-hover` and `-focus`, `--interactive-*`, `--graph-line`, `--canvas-dot-pattern`, `--slider-track-background` and others derive from them.
- Radii: `--radius-s/m/l/xl` (4/8/12/24px by default), plus `--nav-item-radius`, `--menu-radius`, `--tooltip-radius`, `--setting-items-radius`, `--tab-radius`, `--tab-radius-active`, `--tab-curve` (the active tab's flared feet), `--status-bar-radius`, `--swatch-radius`, `--toggle-radius`, `--slider-thumb-radius`, `--touch-radius-*`.
- Shadows: `--shadow-s`, `--shadow-l`, `--menu-shadow`, `--tooltip-shadow`, `--modal-shadow` (none), `--input-shadow` / `-hover`, `--slider-thumb-shadow*`. The command palette (`.prompt`) uses `--shadow-l` and `--radius-l` directly.
- Surfaces: `--titlebar-*`, `--tab-container-background`, `--tab-background-active`, `--tab-outline-color`, `--tab-divider-color`, `--sidebar-tab-container-background`, `--ribbon-background(-collapsed)` (the ribbon is 0px wide in this layout), `--status-bar-*` (a floating status bar, `--status-bar-position: fixed`), `--menu-background` / `-border-color`, `--modal-background` / `-border-color` / `-sidebar-background`, `--settings-background`, `--setting-items-*`, `--prompt-*`, `--suggestion-background`, `--tooltip-background` / `-color`, `--mobile-sidebar-background`.
- Text inputs: `input[type=text]` and friends draw `border: var(--input-border-width) solid var(--background-modifier-border)` (0,1,1); `:focus` / `:active` set `border-color: var(--background-modifier-border-focus)` (0,2,1) and `:focus-visible` adds a 2px box shadow in the same colour. Buttons: `button:not(.clickable-icon)` uses `--interactive-normal` and `--input-shadow`; `.mod-cta` the accent. In Settings on macOS, dropdowns are transparent with the chevron on `--interactive-normal`.
- Toggles (`.checkbox-container`): off track `--background-modifier-border-hover`, on track `--interactive-accent`, thumb `--toggle-thumb-color`; focus is an `outline` in `--background-modifier-border-focus` with no offset.

### Windows, menus and tooltips

- Settings open in their own popout window in 1.15.1 (`app.setting.win`). `dev:screenshot` captures only the main window; `await app.setting.win.electronWindow.webContents.capturePage()` and `require('fs').writeFileSync(path, img.toPNG())` in `eval` capture Settings. `app.workspace.openPopoutLeaf()` also works; the theme applies to both (body classes and variables present).
- Context menus are native on macOS by default; `app.vault.setConfig('nativeMenus', false)` makes them DOM `.menu` elements (then a `contextmenu` event on `.nav-file-title` opens one).
- Modal used for evidence: `workspace:export-pdf` (toggles, dropdowns, slider, buttons); nothing is exported until its button is pressed. Escape through `electronWindow.webContents.sendInputEvent({type: 'keyDown', keyCode: 'Escape'})` closes it reliably.
- Tooltips appear on a real hover only; synthetic `mouseover` events and `sendInputEvent` mouse moves did not show one while the window was not focused, so tooltips were not captured.

### Focus

- Nearly every native focus indicator (`button`, `.clickable-icon`, dropdowns, `.setting-item` (an `::after` inset shadow), `.tree-item-self.has-focus`, vertical tab items, inputs, checkboxes, slider thumbs) is drawn in `--background-modifier-border-focus`, which is `--color-base-40` by default (`#bdbdbd` light, about 1.8:1 on white).
- Tab stops without any focus style: `.metadata-properties-heading` and the Reading View's `.markdown-preview-view` (scroll container).
- `el.focus()` from `eval` does not match `:focus-visible`; Tab key events sent with `electronWindow.webContents.sendInputEvent({type: 'keyDown', keyCode: 'Tab'})` do, also in the Settings window (`app.setting.win.electronWindow.webContents`).
- Selection: `::selection` and `.markdown-source-view.mod-cm6 ::selection` use `--text-selection` (the accent at 33% with transparency, mixed in oklch). Caret: `--caret-color`.

### Narrow panes and side padding

- The Markdown leaf's content is the named container `composure-leaf` (COM-17), for `@container composure-leaf (…)` queries on the pane width.
- `--file-margins` is declared on `body` as `var(--file-margins-y) var(--file-margins-x)` (32px each on desktop; `.is-mobile` sets x 24px, y 8px). Because the shorthand is resolved on `body`, overriding `--file-margins-x` on a note also needs `--file-margins` re-declared there. Padding is applied by `.markdown-preview-view` and `.view-content > .markdown-source-view.mod-cm6 > .cm-editor > .cm-scroller`. Side docks set `--file-margins: var(--size-4-5)` on their own views (0,2,0).
- Container units resolve against the nearest ancestor that is a size container (never the element itself). Composure makes `.workspace-leaf-content[data-type="markdown"]` an inline-size container, so the note's padding follows the pane. Layout containment makes it the containing block for fixed-position descendants; inside a Markdown leaf the only such element is CodeMirror's off-screen `.cm-announced`, CodeMirror's tooltips detect a containing block and switch to absolute positioning, and Patchwork's lightbox, overlays and popovers are appended to `body`.
- At a 321px pane (window 642px, two vertical panes, sidebars collapsed) every fixture note in both views had `scrollWidth == clientWidth` on the scroller. Elements reaching past the content edge: the Live Preview table widget (16px, its handles) and hero images (exactly the margin).

### Mobile emulation

- `dev:mobile on` reloads the app; body gets `emulate-mobile is-mobile` and `is-phone` (at a 390px window, set with `electronWindow.setBounds`) or `is-tablet`. Workspace layout changes to the 1.15 phone layout: floating pill buttons (`--navbar-*`, `--touch-radius-*` equal to the `--touch-size-*`, 24–60px), drawers (`.workspace-drawer`, `--mobile-sidebar-*`), and a floating editing toolbar (`.mobile-toolbar`, options 40×44px, view-header actions 44×44px, the same with the default theme).
- `.is-mobile .metadata-content` puts properties on a card (`--background-primary-alt`, radius `--touch-radius-xxs`, 24px) and `.is-phone .metadata-container` sets taller inputs.

## Print and PDF export (COM-8)

Read from Obsidian 1.15.1's `app.js` and `app.css` and checked by exporting the fixtures (desktop, macOS).

### How the desktop export works

- `workspace:export-pdf` (and the More options menu) calls `view.printToPdf()`, which opens the export modal (Include file name as title, Page size, Landscape, Margin: Default / Minimal / None, Downscale percent). Its Export button saves the options in the vault config (`pdfExportSettings`), asks for a path with `electron.remote.dialog.showSaveDialog`, then runs `modal.printToPdf(options)`.
- `printToPdfDesktop` opens a **hidden window**, copies the app's stylesheets (the theme included) and the body classes into it, **removes `theme-dark` and adds `theme-light`** on its body, renders the note into `body > div.print`, waits, and asks the main process to call Electron's `webContents.printToPDF(options)` (print media, `printBackground` not set, so the page and body backgrounds are not printed; element backgrounds print because Obsidian sets `-webkit-print-color-adjust: exact`). With `open: true` (always, from the button) the main process then opens the PDF in the default viewer.
- Mobile (`printToPdfMobile`) builds `div.print.theme-light` in the current document, then clones the body with `theme-light` into an HTML string for the native printer. Not tested.

### The print DOM

```
body.theme-light (plus the app's other body classes)
  div.print
    div.markdown-preview-view.markdown-rendered[.show-properties][.rtl].<the note's cssclasses>
      h1                                   the file name, only with "Include file name as title"
      div.mod-frontmatter.mod-ui > pre.frontmatter   (hidden)
      div > h1 | p | pre | table | blockquote | ul | div.callout | …   one plain div per block
      hr                                   horizontal rules are not wrapped
```

- **The note's `cssclasses` are on the wrapper**, so presets apply in print exactly as in Reading View (measured before COM-93: Technical printed its former H2 band and 3px H1 rule, Portfolio its italic quotes and plain headings).
- No `.markdown-preview-sizer`, no `.el-*` wrappers, no `.is-readable-line-width`, no `.mod-header` / inline title, no `.workspace-leaf-content`. Consequences: Obsidian's heading spacing (keyed on `.el-*`) is missing; the page is the measure; every rule gated on readable line length (Portfolio canvas, wide tables, hero images) does not apply; container units (`cqi`) fall back to the small viewport, which is the page.
- **Properties are never printed:** the export renders the Markdown body only (no `.metadata-container`), and `app.css` hides `.metadata-container` in print as well. The front matter `pre` is present but hidden.
- Lists have no `span.list-bullet`: bullets are native markers (`ul` and `li` compute `list-style-type: disc` at every level, the marker in `--list-marker-color`), task items `list-style-type: none`. Variables such as `--list-bullet-radius` do not reach them (COM-16).
- Folded callouts print open (`.callout-content { display: inherit !important }`); a raw HTML `<details>` prints as it is (closed shows only its summary).
- Embeds render as in Reading View (`.internal-embed.markdown-embed.inline-embed`); `app.css` removes their height limit and hides `.markdown-embed-link`.

### Obsidian's own print CSS (`@media print`)

`.print .markdown-preview-view { color: initial }` (black text), `.print .external-link { background: none; padding-right: 0 }` (no arrow icon), `body > :not(.print)` and the app chrome hidden, `body { --font-text: var(--font-print) !important }` where `--font-print` is `var(--font-print-override), var(--font-text-override), var(--font-text-theme), "Arial"`, so the theme font prints unless the user picked a text or print font. Scrolling and clipping that remain from screen styles: `pre { overflow-x: auto }`, `.callout { overflow: hidden }`, `.callout-content { overflow-x: auto }`, table cells `overflow: hidden; text-overflow: ellipsis`, and the plain `div` around a table scrolls (`overflow-x: auto`). Chromium prints a scroll container as one unbreakable box and cuts what overflows it: before COM-8 long code lines and the right-hand columns of a wide table were cut off at the page edge, with a scroll bar drawn under them.

### Driving it in tests

See `.agents/facts/testing.md`: the modal instance can be captured and `modal.printToPdf({…, open: false, filepath})` called directly, which runs the real export without the save dialog. `modal.testPrint()` builds the print DOM in the main window for inspection.

## Style Settings (COM-9)

Observed with Style Settings 1.0.9 (`obsidian-style-settings`) in Obsidian 1.15.1. Kept as a record: since COM-84 the theme has no `@settings` block, and Composure Companion applies the settings (it puts the same classes and variables on `body` itself, see `docs/dev/guides/Settings-contract.md`). The Obsidian findings below (Font size, Inter, PDF export copying body classes) still hold.

- The plugin reads `/* @settings … */` (also `/*! @settings`) YAML comments from every loaded stylesheet, the theme included; the build keeps comments. Parse errors would appear in the plugin's `errorList` and the console; Composure's block parsed with none (15 entries).
- `body` gets `css-settings-manager`. A class-select adds its current option's value to `body`, **including the default option** when nothing is saved; a class-toggle adds its id when on. Classes are removed and re-added on every change.
- Variables go into `<style id="css-settings-manager">` as `body.css-settings-manager { --id: value }` (themed colours: `body.theme-light.css-settings-manager` / `body.theme-dark.css-settings-manager`). Only settings present in the saved data are written: an untouched variable setting writes nothing, so `var(--id, fallback)` falls back. A variable-text left empty writes an empty value, which a `var()` fallback does not replace.
- Changing a setting triggers `css-change`; the Style Settings view re-renders on theme change with its sections collapsed.
- `--font-text-size` is always written inline on `body` by Obsidian (the Font size setting), so a theme cannot offer a body size that coexists with it.
- Obsidian 1.15.1 includes `@font-face { font-family: "Inter" }` (variable, 100–900, upright loaded, italic on demand) in its own stylesheet; `"Inter"` in a font stack resolves to it without a local install. `document.fonts.check()` is not a reliable test for local fonts (it returns true for any family it does not have to load); compare rendered widths instead.
- PDF export copies the body classes and stylesheets, including the Style Settings style element, into the export window: default presentation, heading treatments, monochrome callouts, the light link colour and the Inter font all appeared in exported PDFs.

## Acceptance walk-through (COM-10)

- Live Preview with front matter: the first child of `.cm-content` is a zero-height `<div contenteditable="false">` without a class (CodeMirror's widget for the hidden front matter source), before the first heading's `.cm-line`, so `.cm-content > .cm-line:first-child` does not match the first visible line of such a note (defect D1 in `docs/dev/ops/Acceptance-evidence.md`, fixed in COM-14 by also matching `div:first-child:not([class])[contenteditable="false"] + .cm-line`). CodeMirror's viewport gaps are `div.cm-gap` (with an inline height), so that selector does not catch a heading after a gap when a long note is scrolled.
- Reading View keeps the front matter as a hidden `div.el-pre.mod-frontmatter.mod-ui > pre.frontmatter`; a script looking for the first code block must skip it (`.el-pre:not(.mod-frontmatter)`). Reading View also renders sections lazily: scroll (`view.previewMode.applyScroll(line)`) before querying blocks further down.
- `app.workspace.trigger('hover-link', …)` shows a page preview from Reading View only when the event carries the modifier (`metaKey` / `ctrlKey`), with the Page preview core plugin on.
- Hero images (before COM-15): Reading View scaled a `|hero` image to the full pane even past its natural width, because the theme set the `img` to `width: 100%` of a pane-wide embed; Live Preview kept the natural width because Obsidian's `.image-wrapper` there is sized by the image (measured at a 2240px pane; D2). Since COM-15 both views size the embed `max-content` up to the pane width, as for other images.

## CSS variables checked

Computed in the app (default theme, dark mode) before Composure overrode them, and checked against https://docs.obsidian.md/Reference/CSS+variables:

| Variable | Default observed | Notes |
|---|---|---|
| `--font-text-theme`, `--font-interface-theme`, `--font-monospace-theme` | `"??"` placeholder | `--font-text` is `override, theme, defaults`, so the user's font setting comes first. |
| `--font-text-size` | `16px` | The user's font size setting. |
| `--h1-size` … `--h6-size` | `1.618em` … | Also `--hN-weight`, `--hN-line-height`, `--hN-color`, `--hN-font`, `--hN-variant`, `--hN-style` (documented) and `--hN-letter-spacing` (exists, `-.015em`; not on the headings reference page). |
| `--inline-title-size`, `-weight`, `-line-height`, `-color`, `-font`, `-style`, `-variant` | follow H1 | Documented. `--inline-title-margin-bottom` (`.5em`) and `--inline-title-letter-spacing` exist but are not on the reference page. |
| `--file-line-width` | `700px` | Readable line length. |
| `--line-height-normal`, `--line-height-tight` | `1.5`, `1.3` | |
| `--p-spacing`, `--heading-spacing` | `1rem`, `calc(1rem * 2.5)` | Substituted unresolved, so `em` values resolve on the element that uses them. |
| `--background-primary`, `--background-primary-alt`, `--background-secondary`, `--background-secondary-alt`, `--background-modifier-border` | | |
| `--text-normal`, `--text-muted`, `--text-faint`, `--text-accent`, `--interactive-accent` | | Accent derives from `--accent-h/s/l`; a user accent is set inline on `body` and so beats a theme default. |
| `--link-color`, `--link-color-hover`, `--link-external-color`, `--link-unresolved-color`, `--link-unresolved-opacity` (`.7`), `--link-unresolved-decoration-style`, `--link-decoration` | | |
| `--code-normal`, `--code-background` | | Used by both inline code and code blocks. |
| `--hr-color`, `--heading-formatting` | | |

## Fonts

Public Sans 2.001 has no `smcp` (small capitals) feature. `font-variant-caps: small-caps` therefore uses Chromium's synthesised small capitals (scaled capitals), which looked acceptable at H5 with tracking and weight 650.

## Driving the app for tests

- Mode: `app.changeTheme('moonstone')` (light) or `app.changeTheme('obsidian')` (dark).
- View: `view.setState({...view.getState(), mode: 'preview'}, {history: false})` for Reading View, `mode: 'source', source: false` for Live Preview, `source: true` for Source Mode.
- Caret and selection: `view.editor.setSelections([...])` after `view.editor.focus()`.
- Window size: `electronWindow.getBounds()` / `electronWindow.setBounds({x, y, width, height})` work in `eval`; restore the original bounds afterwards. `app.workspace.leftSplit.collapse()` / `.expand()` toggles the left sidebar.
- Split pane: `app.workspace.getLeaf('split', 'vertical')`, then `leaf.openFile(app.vault.getAbstractFileByPath(path))`; `leaf.detach()` closes it.
- Readable line length: `app.vault.setConfig('readableLineLength', false|true)` applies at once.
- Hover preview: `app.workspace.trigger('hover-link', {event, source: 'preview', hoverParent: view, targetEl, linktext, sourcePath})`.

## Obsidian 1.16.2 (COM-122)

Compared with 1.15.1 on the same machine and installer (Electron 43.8.9, Chromium 150), two instances side by side on copies of the test vault. Method: `app.css` and `app.js` of both versions taken from their `.asar` files and compared; then every element's computed style and box in every fixture, both views, compared between the versions.

- No class or attribute the theme selects was removed. Of the Obsidian variables the theme sets, two are no longer read: `--slider-thumb-border-color` and `--slider-thumb-shadow-focus` (a slider's focus is now a 3px outline in `--background-modifier-border-focus`).
- Callouts: `.callout-content` has `padding-inline-start: var(--callout-content-indent)` (default `calc(var(--icon-size) + var(--size-4-2))`, 24px). `.callout` has `margin-block: var(--p-spacing)` (was `margin: 1em 0`), and the Live Preview rule `.markdown-source-view.mod-cm6 .callout { margin: 0 }` is gone; the widget is flush through `.markdown-rendered > :first-child` and `:last-child`. New: `.callout-content > :first-child { margin-top: … }`, which also reaches a Patchwork collage. `--callout-border-width` defaults to `var(--border-width)` (was 0) and `--callout-border-opacity` to `.05` (was `.25`); the theme sets the width to 0 and draws its own rule, so neither shows.
- Inline code: `--code-inline-radius`, `--code-inline-background`, `--code-inline-padding-*`, `--code-inline-size`, `--code-inline-border-*`. In Live Preview the rule is `.cm-s-obsidian span.cm-inline-code:not(.cm-formatting):not(.cm-hmd-indented-code):not(.obsidian-search-match-highlight)`, which outranks `.cm-s-obsidian .cm-line:not(.HyperMD-codeblock) span.cm-inline-code`: set the variables rather than the properties.
- Code blocks: `--code-padding-x` (20px) and `--code-padding-y` (16px); `.code-block-flair` has its own radius (`--radius-s`) and sits 8px from the top and right; the copy button has no margin and 8px padding.
- Footnotes: references are labels styled by `--footnote-ref-background`, `-background-hover`, `-color`, `-color-hover`, `-padding-x`, `-padding-y`, `-radius`. Reading View no longer shows the brackets; Live Preview folds the reference to `span.cm-footref-label.is-collapsed`.
- Controls: `--toggle-radius`, `--toggle-thumb-radius` and `--slider-thumb-radius` default to `var(--radius-xl)` (were fixed lengths). `--toggle-background` defaults to `--background-modifier-border-hover`. Number settings such as Font size are a `.stepper` (two `.stepper-button`s, `--stepper-*` variables) instead of a slider.
- Settings: a tab's `containerEl` is inside `.setting-tab-screen`, inside `.vertical-tab-content-container`.
- Properties: date and date-time values are a `div.date-input` instead of `input[type=date]`; the calendar icon is gone.
- Live Preview: a blank line has `.HyperMD-empty-line`; `img.cm-widgetBuffer` is `vertical-align: baseline` (was `text-top`), which moves heading lines by 1 to 2px. An embed whose note shows its title has `.markdown-embed.show-inline-title`.
- Other: `--corner-shape: superellipse(1.33)` on macOS (the theme sets `round`), iframes inside `div.webview-frame`, and `#invert` on an image link inverts it in dark mode.
- Print: the print DOM is still `body > .print > .markdown-preview-view.markdown-rendered` with the note's classes; an exported fixture (Callouts and embeds technical, A4) is the same picture, page for page, from both versions.
