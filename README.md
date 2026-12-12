# Composure

**One theme. Many forms.** Considered typography and adaptable document layouts for [Obsidian](https://obsidian.md).

Composure is a document-first theme. The same theme makes an engineering runbook, a personal essay and a photography-rich travel journal look professionally published. Hierarchy comes from type, weight, whitespace, rules and tonal shading rather than differently coloured headings.

> **Status: in development.** Not yet released or submitted to the community theme directory.

## Screenshots

Obsidian 1.15.1 on macOS, Reading View, sidebars collapsed. The notes are fixtures from `composure-test-vault/`; the photographs are the author's.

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
| `composure-technical` | Runbooks, specifications, meeting and reference notes | Denser rhythm, wider measure, strong rule under H1, shaded band behind H2 |
| `composure-editorial` | Essays, journals, general knowledge (the default) | Calm rhythm, thin rule under H1, plain H2, subtle rule under H3 |
| `composure-portfolio` | Travel and photo journals, galleries, visual notes | Airy rhythm, plain headings, prose at a comfortable measure, images may use a wider canvas, larger italic quotations |

The presentation only changes how a note looks. It never changes the note's content.

- Other classes in `cssclasses` are left alone. Class names are case-sensitive.
- If a note lists more than one Composure class, Portfolio wins over Technical, and Technical over Editorial.
- An embedded note (`![[Note]]`) takes the presentation of the note that embeds it. Hover previews show the linked note's own presentation.
- With Obsidian's **Readable line length** turned off, notes fill the pane in every presentation, as they do natively.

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

Images are shown whole, with square corners, never wider than the note. Put images on consecutive lines to stack them, or on one line to set them side by side. In Portfolio, images may be wider than the text, up to 1100px.

To let one image run the full width of the pane, in any presentation, write `hero` after the pipe. A hero image is never enlarged past its own size: on a pane wider than the photograph it keeps its natural width, centred (so export heroes at least as wide as the widest screen you care about, for example 2400px):

```markdown
![[harbour.jpg|hero]]
```

This uses the image's alt text, so a screen reader reads "hero". Captions come from `<figure>` and `<figcaption>`, or from Patchwork; alt text is never shown as a caption.

## Settings (optional)

Composure needs no plugin. With the [Style Settings](https://github.com/obsidian-community/obsidian-style-settings) plugin installed, a **Composure** section offers a few vault-wide choices. Without the plugin, or with it installed and nothing changed, notes look exactly the same.

| Setting | Id | Choices (default first) | What it does |
|---|---|---|---|
| Default presentation | `composure-default` | Editorial, Technical, Portfolio | Presentation of notes without a Composure class. |
| Font | `composure-font` | Public Sans (built in), Inter, System font | Font of note text and headings. Inter is the copy Obsidian ships, or an installed Inter. |
| Line spacing | `composure-user-line-spacing` | Presentation default, Tighter (−0.1), Looser (+0.1), Loosest (+0.2) | Added to each presentation's line height (1.5, 1.65, 1.7). |
| Text width | `composure-user-width-scale` | Presentation default, Narrower (90%), Wider (115%), Widest (130%) | Scales each presentation's text width, while Readable line length is on. |
| Link colour | `composure-user-link` | `#0068C0` light, `#82B6E8` dark | Colour of links in notes. Keep 4.5:1 contrast with the page. |
| Page title | `composure-title` | Title, Ruled title, Quiet | The file name above the note. Ruled title adds the presentation's H1 rule; Quiet sets it as a small muted label so the note's own first heading reads as its title. Hide it with Obsidian's Show inline title. |
| Heading 1, 2, 3 | `composure-h1-treatment` … `composure-h3-treatment` | Presentation default, Plain, Rule below, Shaded band, Left border | Each level separately, in every presentation. |
| Monochrome callouts | `composure-callouts-monochrome` | Off, On | Every callout type in the muted ink; icons and titles still tell them apart. |

- **A class on a note always wins.** A note with `composure-technical`, `composure-editorial` or `composure-portfolio` keeps that presentation whatever the default; the default applies only to notes without one (and to notes embedded in them, which follow the host note).
- **Obsidian's own settings come first.** A text font chosen in Settings → Appearance overrides the Font choice. Text size is Obsidian's Font size setting (Appearance); headings, spacing and widths follow it, so Composure has no separate size setting. Obsidian's accent colour still colours the interface (selection, toggles, buttons); the Link colour setting only changes links in notes.
- The settings also apply to PDF export.
- The ids are stable: from version 1.0 renaming one is a breaking change.

## Printing and PDF

Use Obsidian's **Export to PDF** (command palette, or the note's More options menu). The PDF keeps the note's presentation (Technical, Editorial or Portfolio) and is always light, on white paper with the theme's ink, even when Obsidian is in dark mode. Headings stay with the text that follows them where the page allows; code wraps instead of being cut off; tables wrap to fit the page and repeat their header row; images are never taller than a page; copy buttons, fold arrows and other controls are left out. Page size, margins, landscape and scale are Obsidian's export options.

Known limits, most of them Obsidian's:

- Properties are not part of the export. "Include file name as title" prints the file name as a title above the note, even when the note starts with its own H1.
- The page is the measure: Portfolio's wide image canvas and hero images print at the page width.
- Wide tables (six or more columns) are fitted to the page in equal columns, so a long word in a narrow column can break mid-word. A block that must stay whole (an image, a table row) moves to the next page and can leave space at the foot of the previous one.
- Folded callouts print open; a raw HTML `<details>` element prints as it is shown. Links keep their underline, but URLs are not printed.
- A font chosen in Obsidian's Appearance settings is used in print instead of Public Sans. Tested on macOS desktop only; the mobile export is not tested.

## Companion plugin (prototype)

Composure needs no plugin: a presentation is a class in the note's `cssclasses` property. An optional companion plugin, **Composure Presets**, is being prototyped in [`plugin/`](plugin/README.md): a layout icon in each note's header, the file menu and five commands let you pick Use default, Technical, Editorial or Portfolio without typing class names. It only changes the Composure class in `cssclasses` of the note you chose it for, never writes on its own, and is versioned separately; it is not released yet. Its README lists what Obsidian may reformat in a note's properties when it writes.

## Install (development)

```bash
npm run vault
```

This builds `theme.css` and copies it into `composure-test-vault/.obsidian/themes/Composure/`. To try it in another vault, copy `theme.css` and `manifest.json` into `<vault>/.obsidian/themes/Composure/` and pick Composure under Settings → Appearance.

## Documentation

- [Specification](docs/dev/specs/Specification.md): product and visual intent.
- [Implementation architecture](docs/dev/specs/Implementation-architecture.md): build, persistence contract, optional plugin.
- [Acceptance criteria](docs/dev/specs/Acceptance.md) and [references](docs/dev/specs/References.md).
- [Decisions](docs/dev/decisions.md) and the [changelog](CHANGELOG.md).
- Design prototype: open `docs/dev/design/mockups/preview.html` in a browser. It illustrates the design; it is not a screenshot of the theme.

## Licence

[MIT](LICENSE). Embedded fonts, where present, keep their own licences, noted in `theme.css` and the decision log.
