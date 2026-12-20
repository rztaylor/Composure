---
cssclasses:
  - composure-editorial
tags:
  - start
patchwork: false
---
*One theme. Many forms.* Composure is an Obsidian theme for notes that should read like published documents: a runbook as clear as a manual, an essay as calm as a magazine page, a travel journal that gives its photographs room. This vault is its test bed and its showroom. Everything here is ordinary Markdown.

![[peru-machu-picchu-dawn.jpg|hero]]

## Start here

> [!tip] Three things to try first
> 1. Open one of the [[#The demos|demos]] below and switch between **Reading View** and **Live Preview** (<kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>E</kbd>). They should look the same.
> 2. Switch Obsidian between light and dark (Settings → Appearance, or the command *Toggle light/dark mode*). Every page is designed for both.
> 3. Open the **Properties** of any demo and change `composure-editorial` to `composure-technical` or `composure-portfolio`. The note changes shape; its content does not.

## Everyday and three note styles

A note without a style class is **Everyday**: a modest bold title, small bold headings in the text font, tight lines, nothing ruled or shaded, for lists, reminders and quick notes. Any note can choose one of three note styles instead, with one class in the native `cssclasses` property. No plugin, no special syntax: if you remove the theme, the note is still a clean Markdown file.

```yaml
---
cssclasses:
  - composure-technical
---
```

| | Everyday | Technical | Editorial | Portfolio |
| --- | --- | --- | --- | --- |
| **For** | Lists, reminders, household and quick notes | Runbooks, specifications, plans, reference | Essays, journals, long reads | Travel and photo journals, galleries |
| **Rhythm** | Tight and plain | Dense and ruled | Calm, a journal's narrower column | Airy serif text in a narrow column |
| **Headings** | A modest bold title, small bold headings, no rules | A compact title, a rule above each H2, plain bold H3 | A centred serif title over a short rule, serif H2, small capital H3 | A centred serif italic title, spaced serif capitals for H2, centred italic H3 |
| **Images** | Within the text column | Within the text column | Within the text column | May run wider than the text |
| **Class** | none | `composure-technical` | `composure-editorial` | `composure-portfolio` |

![[south-africa-penguin.jpg]] ![[peru-silencio.jpg]] ![[china-moon-gate.jpg]]

### Everyday

The plain default. Nothing to choose: a shopping list, the bin days or a page of weekend jobs stays a list, with bold headings in the text font and nothing ruled or shaded. See [[Shopping]], [[Bin days]] and [[Weekend jobs]].

### Technical

Hierarchy you can scan in an incident. A rule above every section, compact tables at the left, code that wraps rather than scrolls, callouts that separate a warning from a tip at a glance. See the [[Cape field plan]] and the [[Operating Kubernetes with k9s|k9s runbook]].

### Editorial

A journal's page: a centred serif title and opening paragraph, serif headings, a comfortable line length and quotations that sit back from the text. Made for reading in one sitting: [[The long way to Machu Picchu]].

### Portfolio

For notes where the pictures are the point, set like the text pages of a photobook: a centred serif italic title, centred headings and serif text in a narrow column. Photographs may run wider than the text; a `hero` image can fill the pane from edge to edge, like the one at the top of this page. See [[Water and stone]].

## The demos

Realistic documents, each written for its note style; the longer ones share the same photographs.

| Demo | Note style | Shows off |
| --- | --- | --- |
| [[The long way to Machu Picchu]] | Editorial | Long-form essay: standfirst, epigraph, figures with captions, side-by-side photographs, a hero, footnotes, a data table, a callout |
| [[Water and stone]] | Portfolio | Photo journal with **Patchwork**: hero, wide canvas, a two-picture gallery, a floated moon gate, a centred captioned picture, a justified contact-sheet gallery |
| [[Cape field plan]] | Technical | A trip plan as an engineer would write it, with **Patchwork** for the shot list: itinerary table, Gantt chart, a captioned collage and gallery, kit weights, a backup script, a flowchart, exposure maths, a checklist |
| [[Operating Kubernetes with k9s]] | Technical, Wider | An on-call runbook: seven procedures, keyboard keys, decision tables, warnings and dangers, a triage flowchart, terminal screenshots in light and dark skins |
| [[Shopping]] | Everyday | A quick list with ticked items and a line of reminders |
| [[Bin days]] | Everyday | A few lines of household notes, nothing to choose |

Two demos use [Patchwork](https://github.com/rztaylor/Patchwork), a separate plugin for galleries and collages that is enabled in this vault; each says so at the top. The others use Composure alone. Composure never needs Patchwork, and the two are built to work together.

Short notes written to be photographed for the theme listing (`docs/media/poster/`), one per note style, Composure alone:

- [[Havana in colour]] — Portfolio: a panorama and photographs side by side.
- [[Rome at first light]] — Editorial: standfirst, a photograph, a quotation with attribution.
- [[Release checklist]] — Technical: callouts, a table, a code block and a task list.

Earlier fixtures that also read as finished documents:

- [[Editorial Rome essay|Rome in layers]] — an Editorial essay about a week in Rome.
- [[Portfolio travel journal|Old cars and sea walls]] and its twin [[Editorial travel journal]] — the same Cuba journal in two note styles; open them side by side.
- [[Technical runbook|Service recovery runbook]] — a shorter Technical runbook.

## Feature tour

Each page below isolates one part of the theme. Most come in three versions, one per note style, so you can compare them side by side (drag a tab to split the pane).

| Feature | Pages | What to look at |
| --- | --- | --- |
| **Heading scale** | [[Headings]] | Six levels; hierarchy through size, weight and rules rather than colour |
| **Inline elements and blocks** | [[Elements]] · [[Elements technical]] · [[Elements portfolio]] | Emphasis, highlights, links, tags, footnotes, keyboard keys, quotations, lists, tasks, tables, code, rules |
| **Callouts** | [[Callouts and embeds]] · [[Callouts and embeds technical]] · [[Callouts and embeds portfolio]] | Every callout type, folding, nesting, Mermaid and maths |
| **Images** | [[Images]] · [[Images technical]] · [[Images portfolio]] | Single images, stacks, side-by-side rows, captions, the `hero` keyword, the Portfolio canvas |
| **Embedded notes** | [[Embeds across presets]] · [[Embed source]] | An embed takes the note style of the note that hosts it |
| **Table styles** | [[Table styles editorial]] · [[Table styles technical]] · [[Table styles portfolio]] · [[Table styles none]] | Row numbers, stripes, gridlines, aligned figures, small text, no wrapping and centring, chosen with `composure-table-*` classes |
| **Seamless embeds** | [[Embeds seamless editorial]] · [[Embeds seamless technical]] · [[Embeds seamless portfolio]] | With `composure-embed-seamless`, embedded text reads as part of the page |
| **Properties** | [[Properties]] | Every property type: text, numbers, dates, checkboxes, lists, links |
| **Note style rules** | [[Preset conflict]] · [[Preset unknown class]] | Several classes at once (Portfolio wins), unknown or miscased classes (Everyday) |
| **Everyday** | [[Weekend jobs]] | A quick note with no style class: the plain default |
| **Same text, four ways** | [[Default sample]] · [[Editorial sample]] · [[Technical sample]] · [[Portfolio sample]] | Identical content in each note style (Default sample has no style class, so it is Everyday) |
| **Print and PDF** | [[Print stress]] | Export it to PDF: white paper, no clipping, headings kept with their text |
| **Patchwork** | [[Patchwork]] · [[Patchwork portfolio]] | Composure stays out of the way of the Patchwork gallery plugin |

## Width

Width is a second, independent choice. Add one of these alongside the note style:

- `composure-standard` — a reading column: about 72 characters in Everyday and Technical, narrower in Editorial (about 68) and Portfolio (at most 580px).
- `composure-wide` — a wider column, for tables and screenshots. The [[Operating Kubernetes with k9s|k9s runbook]] uses it.

A note without a width class takes its note style's default: Wider for Technical, Standard for the others.
- `composure-full` — the whole pane; you set the measure by sizing the window.

## Images

Write images the usual way. Put them on consecutive lines to stack them, or on one line to set them side by side:

```markdown
![[peru-lagoon.jpg]] ![[peru-dunes.jpg]]
```

![[peru-lagoon.jpg]] ![[peru-dunes.jpg]]

Write `hero` after the pipe (`![[harbour.jpg|hero]]`) to let one image run the full width of the pane in any note style. For a caption, use a `<figure>` with a `<figcaption>`:

<figure>
<img src="images/peru-taquile-arch.jpg" alt="A stone arch on Taquile Island framing Lake Titicaca">
<figcaption>A stone arch on Taquile, framing Lake Titicaca. Captions sit under the image in small, muted type.</figcaption>
</figure>

## Settings, if you want them

Composure needs no plugin. The optional **Composure Companion** plugin (enabled in this vault) offers the vault-wide choices under **Settings → Composure Companion**: each note style's default width, fonts, line spacing, text width, link colour, how the page title is shown, a treatment for each of H1 to H3, palettes and background contrast, callout and embed styles, Properties as a list or a strip, and diagram and table alignment. A class on a note always wins over a default.

The plugin also adds Style and Width buttons to each note's header, so you can pick a note style or width without typing a class name.

## About this vault

This is also the theme's test vault. The `Fixtures` folder holds the feature pages above; `Scratch` holds throwaway notes for individual tests and is not kept in the repository. Install the current build with `npm run vault` from the repository root.

### Credits

- **Photographs:** the theme author's own, used with permission in this repository.
- **k9s screenshots** in `images/k9s/`: from the [k9s project](https://github.com/derailed/k9s) (`assets/skins/stock.png`, `assets/skins/one-light.png`, `assets/story/pulses_tripped.png`, `assets/screen_logs.png`), © the k9s authors, licensed under the Apache License 2.0; a copy of the licence is in `images/k9s/LICENSE-k9s.txt`. Resized and colour-reduced; otherwise unchanged. k9s is not affiliated with Composure.
- The procedures, clusters and trips in the demos are illustrative.
