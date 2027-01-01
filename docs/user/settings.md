# Settings

[Guide index](README.md) · Previous: [PDF export, narrow panes and phones](export-and-mobile.md) · Next: [Companion plugin](companion-plugin.md)

Composure needs no settings. The vault-wide choices on this page are made in the optional **[Composure Companion](companion-plugin.md)** plugin. Without the plugin, or with it installed and nothing changed, notes look exactly the same.

Open them with **Settings → Composure Companion**. The theme's settings come first, in five groups: Essentials, Tables and embeds, Page elements, Fonts and text, and Colours. The plugin adds its own Properties group after Essentials. A change applies at once. The settings apply only while Composure is the active theme; choose another theme, or turn the plugin off, and they are all removed.

![The Composure Companion settings page: Essentials open, then the Properties, Page elements, Fonts and text, and Colours groups folded](../media/guide/companion-settings.jpg)
*Settings → Composure Companion as it opens: Essentials open, the other groups folded. Obsidian 1.15.1, light.*

Four things to know first:

- **Each note style keeps its own look.** Its width, headings and callout layout are part of the style, and no setting here changes them. How tables and embeds look is the exception, and is chosen style by style. A note changes its own with `cssclasses` (its width, for example, or `composure-table-left`), and one callout with `boxed` or `bare`; see [Note styles and width](presentations.md) and [Writing](writing.md).
- **A class on a note always wins.** A setting here applies only to notes that have not chosen for themselves in `cssclasses`.
- **Obsidian's own settings come first.** A text font chosen in **Settings → Appearance** overrides the Sans-serif and Serif choices here. Text size is Obsidian's **Font size**; headings, spacing and widths follow it, so Composure has no size setting of its own. Obsidian's accent colour still colours the interface.
- The choices also apply to PDF export.

## Essentials

| Setting | Choices (default first) | What it does |
|---|---|---|
| Default note style | Everyday, Technical, Editorial, Portfolio | The [note style](presentations.md#a-default-for-the-whole-vault) of every note that names none, its width included. A note's own class wins; `composure-everyday` keeps one note Everyday. |
| Page title | Title, Quiet | The file name above the note. **Title** sets it as the note style's title. **Quiet** sets it as a small muted label at the start of the line, so the note's own first heading reads as its title. |
| Properties display | List, Strip | How a note's Properties are laid out when unfolded: one property per row, or the properties flowing as one wrapping line of small capital names and their values. The folded line and folding stay the same. For one note, add `composure-properties-strip` or `composure-properties-list` to its `cssclasses`; see [Writing](writing.md#properties-as-a-strip). |
| Light palette, Dark palette | Slate, Graphite, Flexoki | The colours of light mode and of dark mode, chosen separately; see below. |

To hide the page title altogether, turn off **Show inline title** in Obsidian's Appearance settings. The page title is also printed when **Include file name as title** is on in the PDF export.

![A page title as a small muted label above Properties and the note's own centred first heading](../media/guide/set-title-quiet.jpg)
*Editorial, Page title set to Quiet, Reading View, light.*

### Light palette and Dark palette

A palette is chosen separately for light mode (**Light palette**) and dark mode (**Dark palette**), so you can pair, say, Graphite by day with Slate at night.

| Palette | Character |
|---|---|
| Slate (default) | Blue-grey ink on soft paper |
| Graphite | Neutral grey paper and near-black ink, with no blue cast |
| Flexoki | Warm paper and ink-like text, with muted accents: [Flexoki](https://stephango.com/flexoki) by Steph Ango |

![A runbook in neutral greys](../media/guide/set-palette-graphite-light.jpg)
*Technical, Graphite light palette, Reading View.*

![An essay on warm paper](../media/guide/set-palette-flexoki-light.jpg)
*Editorial, Flexoki light palette, Reading View.*

![A runbook in neutral dark greys](../media/guide/set-palette-graphite-dark.jpg)
*Technical, Graphite dark palette, Reading View.*

![An essay on a warm dark page](../media/guide/set-palette-flexoki-dark.jpg)
*Editorial, Flexoki dark palette, Reading View.*

Slate is shown throughout the rest of this guide. A palette changes colours only: the page, the text, fills, rules, links, code, callouts and the app's own panels. It never changes sizes, spacing or structure, and headings are never coloured by level. Every palette passes the same automated contrast checks as Slate; a few of Flexoki's published colours are nudged slightly darker or lighter to do so.

## Tables and embeds

Each of these is switched on for one [note style](presentations.md) at a time, and then applies to every note of that style, including the notes that have it from the default note style. Technical notes can have gridlines and stripes, say, while Editorial ones stay plain. All are off to begin with, except Centred (on in Everyday, Editorial and Portfolio) and Wide tables (on in Portfolio).

| Setting | What it does | For one note |
|---|---|---|
| Row numbers | A row number at the start of each row. | `composure-table-numbers` |
| Stripes | Every other row lightly shaded. | `composure-table-striped` |
| Gridlines | A border around every cell. | `composure-table-grid` |
| Aligned figures | Figures of equal width, so columns of numbers line up. | `composure-table-tabular` |
| Small text | Smaller text and tighter cells, to fit more columns. | `composure-table-small` |
| No wrapping | Cells never wrap; a table too wide for the note scrolls sideways. | `composure-table-nowrap` |
| Centred | A table narrower than the text is centred, not at the left. | `composure-table-center`, `composure-table-left` |
| Wide tables | A table with too many columns for the text may grow wider than it: up to 1100px, or the whole pane in Technical. Off, it scrolls sideways. | `composure-table-wide`, `composure-table-contained` |
| Seamless embeds | Embedded notes, sections and blocks read as part of the page, with no rule, indent or label. | `composure-embed-seamless` |

A note's own classes add to what its style has. To leave a style's choices out of one note, add `composure-table-plain` (its tables then have only the looks the note names itself; Centred and Wide tables have a class for each direction instead) or `composure-embed-framed` (its embeds keep their rule, indent and label). An embedded note follows the note that shows it. See [Table styles](writing.md#table-styles) and [Seamless embeds](writing.md#seamless-embeds).

## Page elements

| Setting | Choices (default first) | What it does |
|---|---|---|
| Monochrome callouts | Off, On | Every callout type in the muted ink. Types still differ by icon and title. |
| Diagram alignment | Centred, Left | Where a Mermaid diagram narrower than the text sits. Wide diagrams always fit the text. |

![Callouts all in one muted grey, told apart by icon and title](../media/guide/set-callouts-mono.jpg)
*Technical, Monochrome callouts on, Reading View, light.*

## Fonts and text

| Setting | Choices (default first) | What it does |
|---|---|---|
| Sans-serif | Inter, Public Sans (built in), System font | The text of Everyday, Technical and Editorial notes, and the tables, callouts and Properties of every note. Inter is the copy Obsidian ships, or an installed Inter; where neither exists, the built-in Public Sans is used. |
| Serif | Source Serif 4 (built in), System serif | Editorial's title, headings and opening paragraph, and Portfolio's title, headings and text. Source Serif 4 is built into the theme; System serif uses the serif your system provides (on a Mac, Iowan Old Style). |
| Text width | Note style default, Narrower (90%), Wider (115%), Widest (130%) | Scales the Standard and Wider widths. Full width always fills the pane. Applies while Readable line length is on. |
| Line spacing | Note style default, Tighter (−0.1), Looser (+0.1), Loosest (+0.2) | Added to each note style's own line height (Everyday 1.55, Technical 1.5, Editorial 1.65, Portfolio 1.7). |

Technical's headings and title are always in Public Sans, and Everyday's in the sans-serif text font; a text font chosen in Appearance replaces both.

## Colours

### Light and Dark background contrast

By default the sidebars, tabs and status bar sit on a surface slightly apart from the note. **Light background contrast** and **Dark background contrast** change that, with any palette.

| Option | Mode | What it does |
|---|---|---|
| Default | both | Panels slightly apart from the note |
| Low contrast | both | Panels and note share one surface, separated by firmer hairlines |
| Raised | light | Panels a step darker than the note |
| True black | dark | Pure black note and panels, for OLED screens. Menus, the command palette, settings and a phone's sidebar drawers sit on a slightly raised dark surface so they stand out from the page |

![Obsidian with the file explorer open, its panel slightly apart from the note](../media/guide/set-chrome-default.jpg)
*Default background contrast, light, file explorer open.*

![The same window with the panel and the note on one surface](../media/guide/set-chrome-low.jpg)
*Low contrast, light.*

![The same window with the panel a step darker than the note](../media/guide/set-chrome-raised.jpg)
*Raised, light.*

![The same window in dark mode with a pure black note and panels](../media/guide/set-chrome-true-black.jpg)
*True black, dark.*

### Link colour

| Setting | Default | What it does |
|---|---|---|
| Link colour | `#0066BC` in light mode, `#82B6E8` in dark | The colour of links in notes. Keep at least 4.5:1 contrast with the page. Obsidian's Accent colour, in Appearance, still colours the interface. |

## Setting ids

The names in the theme's settings contract, which Composure Companion saves your choices under. The ids are stable: from version 1.0, renaming one is a breaking change.

| Setting | Id |
|---|---|
| Default note style | `composure-default-style` |
| Page title | `composure-title` |
| Properties display | `composure-properties-display` |
| Light palette, Dark palette | `composure-palette-light`, `composure-palette-dark` |
| Row numbers, Stripes, Gridlines, Aligned figures | `composure-style-table-numbers`, `-striped`, `-grid`, `-tabular` |
| Small text, No wrapping, Centred, Wide tables | `composure-style-table-small`, `-nowrap`, `-center`, `-wide` |
| Seamless embeds | `composure-style-embed-seamless` |
| Monochrome callouts | `composure-callouts-monochrome` |
| Diagram alignment | `composure-diagram-align` |
| Sans-serif | `composure-font` |
| Serif | `composure-serif-font` |
| Text width | `composure-user-width-scale` |
| Line spacing | `composure-user-line-spacing` |
| Light and Dark background contrast | `composure-chrome-light`, `composure-chrome-dark` |
| Link colour | `composure-user-link` |

A choice is applied as a class on the app's `body`, for example `composure-palette-light-graphite`, `composure-palette-dark-flexoki` or `composure-properties-display-strip`, and a snippet may use those classes too. A setting made per note style has a class for each, such as `composure-technical-table-grid` or `composure-editorial-embed-seamless`; for a look the style has by itself the class switches it off, such as `composure-everyday-table-left` or `composure-portfolio-table-contained`; `composure-embed-seamless` on `body`, the setting of version 1.0, still switches seamless embeds on for all four. Line spacing, Text width and Link colour are CSS variables (`--composure-user-line-spacing`, `--composure-user-width-scale`, `--composure-user-link`), so without the plugin a [CSS snippet](https://help.obsidian.md/snippets) can set them on `body`; the other settings need the plugin.

Next: [Companion plugin](companion-plugin.md)
