# Composure

**One theme. Many forms.** Considered typography and adaptable document layouts for [Obsidian](https://obsidian.md).

Composure is a document-first theme. The same theme makes an engineering runbook, a personal essay and a photography-rich travel journal look professionally published. Hierarchy comes from type, weight, whitespace, rules and tonal shading rather than differently coloured headings.

> **Status: in development.** Not yet released or submitted to the community theme directory.

![Composure: mix three note styles across your vault, in light and dark. Three Obsidian windows, Technical, Editorial and Portfolio, each half light and half dark](docs/media/composure-listing@2x.png)

## Screenshots

Obsidian 1.15.1 on macOS, Reading View, sidebars collapsed. The notes are fixtures from `composure-test-vault/`; the photographs are the author's (CC BY-NC 4.0, see [Licence](#licence)).

![Technical presentation, light: a runbook with a ruled title, a shaded second-level heading, a numbered list, a code block and a quotation](docs/media/technical-light.png)

![Editorial presentation, light: an essay with a calm measure, a thin rule under the title and a quotation](docs/media/editorial-light.png)

![Portfolio presentation, light: a travel journal with an italic standfirst and a photograph wider than the text](docs/media/portfolio-light.jpg)

![Technical presentation, dark: the same runbook in dark mode](docs/media/technical-dark.png)

Acceptance testing, with what was and was not tested: [Acceptance evidence](docs/dev/ops/Acceptance-evidence.md).

## Three presentations, chosen per note

Add one class to a note's `cssclasses` property. Notes without one use Editorial, or the default chosen in [Settings](#settings-optional).

```yaml
---
cssclasses:
  - composure-technical
---
```

| Class | For | Looks |
|---|---|---|
| `composure-technical` | Runbooks, specifications, meeting and reference notes | Denser rhythm, strong rule under H1, shaded band behind H2 |
| `composure-editorial` | Essays, journals, general knowledge (the default) | Calm rhythm, thin rule under H1, plain H2, subtle rule under H3 |
| `composure-portfolio` | Travel and photo journals, galleries, visual notes | Airy rhythm, plain headings, images may use a wider canvas, larger italic quotations |

The presentation only changes how a note looks. It never changes the note's content.

- Other classes in `cssclasses` are left alone. Class names are case-sensitive.
- If a note lists more than one Composure class, Portfolio wins over Technical, and Technical over Editorial.
- An embedded note (`![[Note]]`) takes the presentation of the note that embeds it. Hover previews show the linked note's own presentation.
- With Obsidian's **Readable line length** turned off, notes fill the pane in every presentation, as they do natively.

### Width

Width is a separate choice from the presentation, made the same way: add one width class to `cssclasses`. Notes without one use Standard, or the default width chosen in [Settings](#settings-optional).

| Class | Width |
|---|---|
| `composure-standard` | About 72 characters, at most 760px, centred (the default) |
| `composure-wide` | A wider centred column, at most 1050px |
| `composure-full` | Fills the pane from its left margin, with no maximum; you set the line length by sizing the window or pane |

```yaml
---
cssclasses:
  - composure-technical
  - composure-full
---
```

If a note lists several width classes, Full wins over Wider, and Wider over Standard. Embedded notes follow the note that embeds them. Width classes apply while **Readable line length** is on; with it off, every note fills the pane.

### Quotations

A quotation sits on a light fill with a rule on its left; Portfolio sets it a little larger, in italic. A quote inside a quote keeps a plain rule.

For the odd quotation that should stand out, use a featured quote, in any presentation. Like a hero image, it is meant to be used sparingly. Write a quote callout with `feature` after the pipe:

```markdown
> [!quote|feature]
> The world is a book, and those who do not travel read only one page.
> - Augustine
```

It is set larger, in italic, with no rule, fill, icon or title, between a pair of rounded quotation marks hanging in the margins, level with its first line. A featured quote that folds (`> [!quote|feature]-`) keeps its title, which holds the fold arrow. Plain `>` quotations are unchanged.

To credit a quotation, in any presentation, end it with a one-item list, or put the name in `<cite>`:

```markdown
> Travel is fatal to prejudice, bigotry, and narrow-mindedness.
> - Mark Twain

> The world is a book, and those who do not travel read only one page.
> <cite>Attributed to Augustine</cite>
```

Both are set small and muted under the quotation, and the list form gets a dash in place of its bullet. Live Preview does not draw lists inside plain quotations, so there the list form shows as typed (`- Mark Twain`); Reading View, PDF export and featured quotes in either view show the attribution. `<cite>` looks the same in both views. A quote ending in a longer list is left as a list.

### Images

Images are shown whole, with square corners, never wider than the note. Put images on consecutive lines to stack them, or on one line to set them side by side. In Portfolio, images may be wider than the text, up to 1100px (or the text width, if that is wider).

To let one image run the full width of the pane, in any presentation, write `hero` after the pipe. A hero image is never enlarged past its own size: on a pane wider than the photograph it keeps its natural width, centred (so export heroes at least as wide as the widest screen you care about, for example 2400px):

```markdown
![[harbour.jpg|hero]]
```

This uses the image's alt text, so a screen reader reads "hero". Captions come from `<figure>` and `<figcaption>`, or from Patchwork; alt text is never shown as a caption.

### Callouts

Callouts take the note's presentation, with a coloured rule and a faint tint. For the look of a printed manual (the icon in a column of its own, a thin rule, then the text, with no title) add `bare` after the callout type:

```markdown
> [!tip|bare]
> Keep a copy of the configuration before you upgrade.
```

`bare` can share the option text with other words, separated by spaces. A callout that folds (`> [!tip|bare]-`) keeps its title, which holds the fold arrow. To give every callout the manual layout, with titles kept, turn on Printed-manual callouts in [Settings](#settings-optional). Patchwork collages keep their own layout.

### Tables

Tables have a shaded header and a line between rows. A note can change how all of its tables look by adding any of these classes to `cssclasses`; they combine freely.

| Class | What it does |
|---|---|
| `composure-table-numbers` | A row number at the start of each row |
| `composure-table-striped` | Every other row lightly shaded |
| `composure-table-grid` | A border around every cell |
| `composure-table-tabular` | Figures of equal width, so columns of numbers line up |
| `composure-table-small` | Smaller text and tighter cells, to fit more columns |
| `composure-table-nowrap` | Cells never wrap; a table too wide for the note scrolls sideways |
| `composure-table-center` | A table narrower than the text is centred |

```yaml
---
cssclasses:
  - composure-technical
  - composure-table-striped
  - composure-table-tabular
---
```

The classes also reach tables that plugins draw as ordinary tables. A table from a Dataview `TABLE` query looks like the note's Markdown tables and takes every class except `composure-table-center`: it always fills the width of the text, so there is nothing to centre. Bases table views take the stripes, gridlines, aligned figures and small text; row numbers, no-wrap and centring do not apply to them. These classes never change a table's width.

### Embedded notes

An embedded note, section or block (`![[Note]]`, `![[Note#Heading]]`, `![[Note#^block]]`) is set apart by a thin rule on its left, with the note's name as a small label. It takes the presentation of the note that embeds it.

When a document is assembled from other notes, the embedded text can read as part of the page instead. Add `composure-embed-seamless` to the note's `cssclasses`:

```yaml
---
cssclasses:
  - composure-editorial
  - composure-embed-seamless
---
```

The rule, the indent and the label go, and the embedded text keeps the same edge and paragraph spacing as the text around it. Point at an embed to see a dashed outline and Obsidian's open-link button. To make every note behave this way, turn on **Seamless embedded notes** in [Settings](#settings-optional). Images, audio, video and PDF embeds are not affected.

## Settings (optional)

Composure needs no plugin. With the [Style Settings](https://github.com/obsidian-community/obsidian-style-settings) plugin installed, a **Composure** section offers a few vault-wide choices. Without the plugin, or with it installed and nothing changed, notes look exactly the same.

| Setting | Id | Choices (default first) | What it does |
|---|---|---|---|
| Default presentation | `composure-default` | Editorial, Technical, Portfolio | Presentation of notes without a Composure class. |
| Default width | `composure-default-width` | Standard, Wider, Full width | Width of notes without a width class. |
| Font | `composure-font` | Inter, Public Sans (built in), System font | Font of note text. Inter is the copy Obsidian ships, or an installed Inter; where neither exists, the built-in Public Sans is used. |
| Heading font | `composure-heading-font` | Public Sans (built in), Same as text | Font of headings and the page title. |
| Line spacing | `composure-user-line-spacing` | Presentation default, Tighter (−0.1), Looser (+0.1), Loosest (+0.2) | Added to each presentation's line height (1.5, 1.65, 1.7). |
| Text width | `composure-user-width-scale` | Presentation default, Narrower (90%), Wider (115%), Widest (130%) | Scales the Standard and Wider widths (not Full), while Readable line length is on. |
| Light palette | `composure-palette-light` | Slate, Graphite, Flexoki | The colours used in light mode. See [Colour palettes](#colour-palettes). |
| Dark palette | `composure-palette-dark` | Slate, Graphite, Flexoki | The colours used in dark mode, chosen separately. |
| Light background contrast | `composure-chrome-light` | Default, Low contrast, Raised | How the panels sit against the note in light mode. See [Background contrast](#background-contrast). |
| Dark background contrast | `composure-chrome-dark` | Default, Low contrast, True black | The same for dark mode. |
| Link colour | `composure-user-link` | `#0066BC` light, `#82B6E8` dark | Colour of links in notes. Keep 4.5:1 contrast with the page. |
| Page title | `composure-title` | Title, Ruled title, Quiet | The file name above the note. Ruled title adds the presentation's H1 rule; Quiet sets it as a small muted label so the note's own first heading reads as its title. Hide it with Obsidian's Show inline title. |
| Heading 1, 2, 3 | `composure-h1-treatment` … `composure-h3-treatment` | Presentation default, Plain, Rule below, Shaded band, Left border | Each level separately, in every presentation. |
| Monochrome callouts | `composure-callouts-monochrome` | Off, On | Every callout type in the muted ink; icons and titles still tell them apart. |
| Printed-manual callouts | `composure-callouts-manual` | Off, On | Every callout as icon, thin rule, then text, with its title in bold beside the icon and no tint. See [Callouts](#callouts). |
| Seamless embedded notes | `composure-embed-seamless` | Off, On | Embedded notes, sections and blocks read as part of the page: no rule, indent or label. The same class works on one note in `cssclasses`. See [Embedded notes](#embedded-notes). |

- **A class on a note always wins.** A note with `composure-technical`, `composure-editorial` or `composure-portfolio` keeps that presentation whatever the default; the default applies only to notes without one (and to notes embedded in them, which follow the host note).
- **Obsidian's own settings come first.** A text font chosen in Settings → Appearance overrides the Font choice. Text size is Obsidian's Font size setting (Appearance); headings, spacing and widths follow it, so Composure has no separate size setting. Obsidian's accent colour still colours the interface (selection, toggles, buttons); the Link colour setting only changes links in notes.
- The settings also apply to PDF export.
- The ids are stable: from version 1.0 renaming one is a breaking change.

### Colour palettes

Composure's own palette is **Slate**: blue-grey ink on soft paper. With Style Settings you can choose another, separately for light mode and for dark mode, so you can pair, say, Graphite by day with Slate at night.

| Palette | Light | Dark | Character |
|---|---|---|---|
| Slate (default) | `composure-palette-light-slate` | `composure-palette-dark-slate` | Blue-grey ink on soft paper |
| Graphite | `composure-palette-light-graphite` | `composure-palette-dark-graphite` | Neutral grey paper and near-black ink, with no blue cast |
| Flexoki | `composure-palette-light-flexoki` | `composure-palette-dark-flexoki` | Warm paper and ink-like text, with muted accents: [Flexoki](https://stephango.com/flexoki) by Steph Ango |

A palette changes colours only: the page, the text, fills, rules, links, code, callouts and the app's own panels. It never changes sizes, spacing or structure, and headings are never coloured by level, so a note keeps its hierarchy in any palette, and in greyscale. Every palette passes the same contrast checks as Slate; a few of Flexoki's published colours are nudged slightly darker or lighter to do so. The class names are what Style Settings puts on the app; a snippet may use them too.

### Background contrast

By default the sidebars, tabs and status bar sit on a surface slightly apart from the note. Style Settings can change that, separately for light and dark mode, with any palette:

| Option | Mode | What it does |
|---|---|---|
| Default | both | Panels slightly apart from the note |
| Low contrast | both | Panels and note share one surface, separated by firmer hairlines |
| Raised | light | Panels a step darker than the note |
| True black | dark | Pure black note and panels, for OLED screens; fills, rules and callouts are re-derived from the palette's ink so structure stays visible. Menus, the command palette, settings and a phone's sidebar drawers sit on a slightly raised dark surface so they stand out from the page |

## Printing and PDF

Use Obsidian's **Export to PDF** (command palette, or the note's More options menu). The PDF keeps the note's presentation (Technical, Editorial or Portfolio) and is always light, on white paper with the theme's ink, even when Obsidian is in dark mode. Headings stay with the text that follows them where the page allows; code wraps instead of being cut off; tables wrap to fit the page and repeat their header row; images are never taller than a page; copy buttons, fold arrows and other controls are left out. Page size, margins, landscape and scale are Obsidian's export options.

Known limits, most of them Obsidian's:

- Properties are not part of the export. "Include file name as title" prints the file name as a title above the note, even when the note starts with its own H1.
- The page is the measure: Portfolio's wide image canvas and hero images print at the page width.
- Wide tables (six or more columns) are fitted to the page in equal columns, so a long word in a narrow column can break mid-word. A block that must stay whole (an image, a table row) moves to the next page and can leave space at the foot of the previous one.
- Folded callouts print open; a raw HTML `<details>` element prints as it is shown. Links keep their underline, but URLs are not printed.
- A font chosen in Obsidian's Appearance settings is used in print instead of Composure's font. Tested on macOS desktop only; the mobile export is not tested.

## Companion plugin

Composure needs no plugin: a presentation is a class in the note's `cssclasses` property. An optional companion plugin, **[Composure Companion](https://github.com/rztaylor/composure-companion)**, has its own repository: a layout icon in each note's header, the file menu and commands let you pick a presentation and width without typing class names, and it keeps Properties folded and tidy. It only changes the Composure classes in `cssclasses` of the note you chose it for, never writes on its own, and is versioned separately; it is not released yet. Its README lists what Obsidian may reformat in a note's properties when it writes.

## Install (development)

```bash
npm run vault
```

This builds `theme.css` and copies it into `composure-test-vault/.obsidian/themes/Composure/`. To try it in another vault, copy `theme.css` and `manifest.json` into `<vault>/.obsidian/themes/Composure/` and pick Composure under Settings → Appearance.

The demos and the Patchwork fixtures use the [Patchwork](https://github.com/rztaylor/Patchwork) plugin. `npm run vault:patchwork` installs its latest release into the test vault, checking each file against the release's published SHA-256 digest and keeping Patchwork's settings; run it again when Patchwork releases a new version, then reload Obsidian.

## Documentation

- **[User guide](docs/user/README.md)**: every presentation, element and option, with screenshots and examples to copy.
- [Specification](docs/dev/specs/Specification.md): product and visual intent.
- [Implementation architecture](docs/dev/specs/Implementation-architecture.md): build, persistence contract, optional plugin.
- [Acceptance criteria](docs/dev/specs/Acceptance.md) and [references](docs/dev/specs/References.md).
- [Decisions](docs/dev/decisions.md) and the [changelog](CHANGELOG.md).
- Design prototype: open `docs/dev/design/mockups/preview.html` in a browser. It illustrates the design; it is not a screenshot of the theme.

## Licence

The theme and the companion plugin: [MIT](LICENSE), © 2026 Robert Taylor.

- **Public Sans**, embedded in `theme.css`: © 2015 The Public Sans Project Authors, [SIL Open Font License 1.1](src/fonts/OFL.txt). The full licence travels inside `theme.css`.
- **Flexoki** colour values, used by the Flexoki palette: © 2023 Steph Ango, [MIT](https://github.com/kepano/flexoki/blob/main/LICENSE). The notice travels inside `theme.css`.
- **Photographs** in `composure-test-vault/images` and in the screenshots: © 2026 Robert Taylor, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (credit, non-commercial), not MIT. See [the notice](composure-test-vault/images/LICENSE.md).
