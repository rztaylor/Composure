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

## Three presentations

Each note picks its presentation with one class in the native `cssclasses` property. No plugin, no special syntax: if you remove the theme, the note is still a clean Markdown file.

```yaml
---
cssclasses:
  - composure-technical
---
```

| | Technical | Editorial | Portfolio |
| --- | --- | --- | --- |
| **For** | Runbooks, specifications, plans, reference | Essays, journals, general notes | Travel and photo journals, galleries |
| **Rhythm** | Dense and ruled | Calm, a book-like measure | Airy, generous space around images |
| **Headings** | Strong rule under H1, shaded band behind H2 | Thin rule under H1, plain H2, fine rule under H3 | Plain, light and large |
| **Images** | Within the text column | Within the text column | May run wider than the text |
| **Class** | `composure-technical` | `composure-editorial` *(default)* | `composure-portfolio` |

![[south-africa-penguin.jpg]] ![[peru-silencio.jpg]] ![[china-moon-gate.jpg]]

### Technical

Hierarchy you can scan in an incident. Shaded section bands, compact tables, code that wraps rather than scrolls, callouts that separate a warning from a tip at a glance. See the [[Cape field plan]] and the [[Operating Kubernetes with k9s|k9s runbook]].

### Editorial

The default for any note without a class. A comfortable line length, a quiet heading scale and quotations that sit back from the text. Made for reading in one sitting: [[The long way to Machu Picchu]].

### Portfolio

For notes where the pictures are the point. Photographs may run wider than the text; headings step back; a `hero` image can fill the pane from edge to edge, like the one at the top of this page. See [[Water and stone]].

## The demos

Realistic documents, each written for its presentation, built from the same photographs.

| Demo | Presentation | Shows off |
| --- | --- | --- |
| [[The long way to Machu Picchu]] | Editorial | Long-form essay: standfirst, epigraph, figures with captions, side-by-side photographs, a hero, footnotes, a data table, a callout |
| [[Water and stone]] | Portfolio | Photo journal with **Patchwork**: hero, wide canvas, a two-picture gallery, a floated moon gate, a centred captioned picture, a justified contact-sheet gallery |
| [[Cape field plan]] | Technical | A trip plan as an engineer would write it, with **Patchwork** for the shot list: itinerary table, Gantt chart, a captioned collage and gallery, kit weights, a backup script, a flowchart, exposure maths, a checklist |
| [[Operating Kubernetes with k9s]] | Technical, Wider | An on-call runbook: seven procedures, keyboard keys, decision tables, warnings and dangers, a triage flowchart, terminal screenshots in light and dark skins |

Two demos use [Patchwork](https://github.com/rztaylor/Patchwork), a separate plugin for galleries and collages that is enabled in this vault; each says so at the top. The others use Composure alone. Composure never needs Patchwork, and the two are built to work together.

Short notes written to be photographed for the theme listing (`docs/media/poster/`), one per presentation, Composure alone:

- [[Havana in colour]] — Portfolio: a panorama and photographs side by side.
- [[Rome at first light]] — Editorial: standfirst, a photograph, a quotation with attribution.
- [[Release checklist]] — Technical: callouts, a table, a code block and a task list.

Earlier fixtures that also read as finished documents:

- [[Editorial Rome essay|Rome in layers]] — an Editorial essay about a week in Rome.
- [[Portfolio travel journal|Old cars and sea walls]] and its twin [[Editorial travel journal]] — the same Cuba journal in two presentations; open them side by side.
- [[Technical runbook|Service recovery runbook]] — a shorter Technical runbook.

## Feature tour

Each page below isolates one part of the theme. Most come in three versions, one per presentation, so you can compare them side by side (drag a tab to split the pane).

| Feature | Pages | What to look at |
| --- | --- | --- |
| **Heading scale** | [[Headings]] | Six levels; hierarchy through size, weight and rules rather than colour |
| **Inline elements and blocks** | [[Elements]] · [[Elements technical]] · [[Elements portfolio]] | Emphasis, highlights, links, tags, footnotes, keyboard keys, quotations, lists, tasks, tables, code, rules |
| **Callouts** | [[Callouts and embeds]] · [[Callouts and embeds technical]] · [[Callouts and embeds portfolio]] | Every callout type, folding, nesting, Mermaid and maths |
| **Images** | [[Images]] · [[Images technical]] · [[Images portfolio]] | Single images, stacks, side-by-side rows, captions, the `hero` keyword, the Portfolio canvas |
| **Embedded notes** | [[Embeds across presets]] · [[Embed source]] | An embed takes the presentation of the note that hosts it |
| **Table styles** | [[Table styles editorial]] · [[Table styles technical]] · [[Table styles portfolio]] · [[Table styles none]] | Row numbers, stripes, gridlines, aligned figures, small text, no wrapping and centring, chosen with `composure-table-*` classes |
| **Seamless embeds** | [[Embeds seamless editorial]] · [[Embeds seamless technical]] · [[Embeds seamless portfolio]] | With `composure-embed-seamless`, embedded text reads as part of the page |
| **Properties** | [[Properties]] | Every property type: text, numbers, dates, checkboxes, lists, links |
| **Presentation rules** | [[Preset conflict]] · [[Preset unknown class]] | Several classes at once (Portfolio wins), unknown or miscased classes (Editorial) |
| **Same text, three ways** | [[Default sample]] · [[Editorial sample]] · [[Technical sample]] · [[Portfolio sample]] | Identical content in each presentation |
| **Print and PDF** | [[Print stress]] | Export it to PDF: white paper, no clipping, headings kept with their text |
| **Patchwork** | [[Patchwork]] · [[Patchwork portfolio]] | Composure stays out of the way of the Patchwork gallery plugin |

## Width

Width is a second, independent choice. Add one of these alongside the presentation:

- `composure-standard` — about 78 characters (the default).
- `composure-wide` — a wider column, for tables and screenshots. The [[Operating Kubernetes with k9s|k9s runbook]] uses it.
- `composure-full` — the whole pane; you set the measure by sizing the window.

## Images

Write images the usual way. Put them on consecutive lines to stack them, or on one line to set them side by side:

```markdown
![[peru-lagoon.jpg]] ![[peru-dunes.jpg]]
```

![[peru-lagoon.jpg]] ![[peru-dunes.jpg]]

Write `hero` after the pipe (`![[harbour.jpg|hero]]`) to let one image run the full width of the pane in any presentation. For a caption, use a `<figure>` with a `<figcaption>`:

<figure>
<img src="images/peru-taquile-arch.jpg" alt="A stone arch on Taquile Island framing Lake Titicaca">
<figcaption>A stone arch on Taquile, framing Lake Titicaca. Captions sit under the image in small, muted type.</figcaption>
</figure>

## Settings, if you want them

Composure needs no plugin. With **Style Settings** installed (it is, in this vault), a *Composure* section offers a few vault-wide choices: the default presentation and width, the font (Inter, the built-in Public Sans or the system font), the heading font, line spacing, text width, link colour, how the page title is shown, a treatment for each of H1 to H3, and monochrome callouts. A class on a note always wins over a default.

The optional **Composure Companion** plugin (a prototype, enabled here as *Composure Presets*) adds a layout icon to each note's header so you can pick a presentation without typing a class name.

## About this vault

This is also the theme's test vault. The `Fixtures` folder holds the feature pages above; `Scratch` holds throwaway notes for individual tests and is not kept in the repository. Install the current build with `npm run vault` from the repository root.

### Credits

- **Photographs:** the theme author's own, used with permission in this repository.
- **k9s screenshots** in `images/k9s/`: from the [k9s project](https://github.com/derailed/k9s) (`assets/skins/stock.png`, `assets/skins/one-light.png`, `assets/story/pulses_tripped.png`, `assets/screen_logs.png`), © the k9s authors, licensed under the Apache License 2.0; a copy of the licence is in `images/k9s/LICENSE-k9s.txt`. Resized and colour-reduced; otherwise unchanged. k9s is not affiliated with Composure.
- The procedures, clusters and trips in the demos are illustrative.
