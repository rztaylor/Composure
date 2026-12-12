# Composure

**One theme. Many forms.** Considered typography and adaptable document layouts for [Obsidian](https://obsidian.md).

Composure is a document-first theme. The same theme makes an engineering runbook, a personal essay and a photography-rich travel journal look professionally published. Hierarchy comes from type, weight, whitespace, rules and tonal shading rather than differently coloured headings.

> **Status: in development.** Not yet released or submitted to the community theme directory.

## Three presentations, chosen per note

Add one class to a note's `cssclasses` property. Notes without one use Editorial.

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
| `composure-portfolio` | Travel and photo journals, galleries, visual notes | Airy rhythm, plain headings, prose at a comfortable measure, images may use a wider canvas |

The presentation only changes how a note looks. It never changes the note's content.

- Other classes in `cssclasses` are left alone. Class names are case-sensitive.
- If a note lists more than one Composure class, Portfolio wins over Technical, and Technical over Editorial.
- An embedded note (`![[Note]]`) takes the presentation of the note that embeds it. Hover previews show the linked note's own presentation.
- With Obsidian's **Readable line length** turned off, notes fill the pane in every presentation, as they do natively.

### Images

Images are shown whole, with square corners, never wider than the note. Put images on consecutive lines to stack them, or on one line to set them side by side. In Portfolio, images may be wider than the text, up to 1100px.

To let one image run the full width of the pane, in any presentation, write `hero` after the pipe:

```markdown
![[harbour.jpg|hero]]
```

This uses the image's alt text, so a screen reader reads "hero". Captions come from `<figure>` and `<figcaption>`, or from Patchwork; alt text is never shown as a caption.

## Printing and PDF

Use Obsidian's **Export to PDF** (command palette, or the note's More options menu). The PDF keeps the note's presentation (Technical, Editorial or Portfolio) and is always light, on white paper with the theme's ink, even when Obsidian is in dark mode. Headings stay with the text that follows them where the page allows; code wraps instead of being cut off; tables wrap to fit the page and repeat their header row; images are never taller than a page; copy buttons, fold arrows and other controls are left out. Page size, margins, landscape and scale are Obsidian's export options.

Known limits, most of them Obsidian's:

- Properties are not part of the export. "Include file name as title" prints the file name as a title above the note, even when the note starts with its own H1.
- The page is the measure: Portfolio's wide image canvas and hero images print at the page width.
- Wide tables (six or more columns) are fitted to the page in equal columns, so a long word in a narrow column can break mid-word. A block that must stay whole (an image, a table row) moves to the next page and can leave space at the foot of the previous one.
- Folded callouts print open; a raw HTML `<details>` element prints as it is shown. Links keep their underline, but URLs are not printed.
- A font chosen in Obsidian's Appearance settings is used in print instead of Public Sans. Tested on macOS desktop only; the mobile export is not tested.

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
