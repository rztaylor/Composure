# Obsidian DOM notes

Observed in Obsidian 1.15.1 (macOS, Electron 43, Chromium 150) with the test vault, December 2026, by reading the live DOM and computed styles through `obsidian eval`. Recheck after Obsidian updates; class names here are observations, not a documented API.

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

## Inline title

`div.inline-title` (contenteditable) is the first child of `.mod-header` in Reading View and of `.cm-sizer` in the editor. It inherits from the view root, so tokens set on the note wrapper reach it. Its type comes from `--inline-title-*` variables. It is shown when `body.show-inline-title` is present.

## Embeds

- A note embed (`![[Note]]`) is `.internal-embed.markdown-embed.inline-embed` (a `span` in Reading View, a `div` widget in Live Preview) containing `div.markdown-embed-title`, `div.markdown-embed-content`, and `div.markdown-embed-link`.
- Inside `.markdown-embed-content` is a full `div.markdown-preview-view.markdown-rendered` with its own `.markdown-preview-sizer`, rendered in Reading View style even inside Live Preview.
- That inner `.markdown-preview-view` carries **the embedded note's own** `cssclasses`. A heading-section embed (`![[Note#Heading]]`) carries none.
- Images embed as `span.internal-embed.media-embed.image-embed > img`.

So preset tokens set on `.markdown-preview-view` apply to embedded notes according to the embedded note's own class (or the default). Its readable-width class is absent, so embeds fill their container.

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
