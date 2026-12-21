# Settings

[Guide index](README.md) · Previous: [PDF export, narrow panes and phones](export-and-mobile.md) · Next: [Companion plugin](companion-plugin.md)

Composure needs no settings. The vault-wide choices on this page are made in the optional **[Composure Companion](companion-plugin.md)** plugin. Without the plugin, or with it installed and nothing changed, notes look exactly the same.

Open them with **Settings → Composure Companion**. The theme's settings come first, in eight groups under Obsidian's own section headings, followed by the plugin's own settings. A change applies at once. The settings apply only while Composure is the active theme; choose another theme, or turn the plugin off, and they are all removed.

![The Composure Companion settings page with the theme's Note style and Text groups](../media/guide/companion-settings.jpg)
*The top of Settings → Composure Companion, Obsidian 1.15.1, light.*

Three things to know first:

- **A class on a note always wins.** A default set here applies only to notes that have not chosen for themselves in `cssclasses`.
- **Obsidian's own settings come first.** A text font chosen in **Settings → Appearance** overrides the Font, Heading font and Serif font choices here. Text size is Obsidian's **Font size**; headings, spacing and widths follow it, so Composure has no size setting of its own. Obsidian's accent colour still colours the interface.
- The choices also apply to PDF export.

## Note style

A note without a style class is always Everyday; there is no setting for a default note style. To make a note Technical, Editorial or Portfolio, name the style in its `cssclasses` ([Note styles and width](presentations.md)).

| Setting | Choices (default first) | What it does |
|---|---|---|
| Everyday width | Standard, Wider, Full width | The width of Everyday notes (notes without a style class) without a width class. Applies while Readable line length is on. |
| Technical width | Wider, Standard, Full width | The width of Technical notes without a width class. Applies while Readable line length is on. |
| Editorial width | Standard, Wider, Full width | The width of Editorial notes without a width class. Editorial's Standard is its narrower essay column, about 68 characters and at most 680px. Applies while Readable line length is on. |
| Portfolio width | Standard, Wider, Full width | The width of Portfolio notes without a width class. Applies while Readable line length is on. |

## Text

| Setting | Choices (default first) | What it does |
|---|---|---|
| Font | Inter, Public Sans (built in), System font | The font of note text. Inter is the copy Obsidian ships, or an installed Inter; where neither exists, the built-in Public Sans is used. |
| Heading font | Public Sans (built in), Same as text | The font of headings and the page title in Technical notes. Everyday notes always use the text font, and Editorial and Portfolio notes the serif (Editorial's third-level headings are in the text font). |
| Serif font | Source Serif 4 (built in), System serif | The serif of the note styles that set their titles or text in one: Editorial's title, headings and opening paragraph, and Portfolio's title, headings and body text. Source Serif 4 is built into the theme; System serif uses the serif your system provides (on a Mac, Iowan Old Style). |
| Line spacing | Note style default, Tighter (−0.1), Looser (+0.1), Loosest (+0.2) | Added to each note style's own line height (Everyday 1.55, Technical 1.5, Editorial 1.65, Portfolio 1.7). |
| Text width | Note style default, Narrower (90%), Wider (115%), Widest (130%) | Scales the Standard and Wider widths. Full width always fills the pane. Applies while Readable line length is on. |
| Link colour | `#0066BC` in light mode, `#82B6E8` in dark | The colour of links in notes. Keep at least 4.5:1 contrast with the page. Obsidian's Accent colour, in Appearance, still colours the interface. |

The group also carries a note, **Text size**, pointing to Obsidian's Font size setting.

## Headings

### Page title

The file name above the note. **Title** is the default; **Ruled title** draws a rule under it: the first-level heading's rule, or a thin rule where that heading has none, as in Everyday, Technical and Portfolio or with Heading 1 set to Plain, Rule above, Shaded band or Left border. Editorial's title already has a short rule of its own, so Ruled title changes nothing there. **Quiet** sets it as a small muted label at the start of the line, so the note's own first heading reads as its title. To hide it altogether, turn off **Show inline title** in Obsidian's Appearance settings. The page title is also printed when **Include file name as title** is on in the PDF export.

![A page title with a rule beneath it](../media/guide/set-title-ruled.jpg)
*Technical, Page title set to Ruled title, Reading View, light.*

![A page title as a small muted label above Properties and the note's own centred first heading](../media/guide/set-title-quiet.jpg)
*Editorial, Page title set to Quiet, Reading View, light.*

### Heading treatments

**Heading 1**, **Heading 2** and **Heading 3** each offer: Note style default, Plain, Rule above, Rule below, Shaded band, Left border. A choice other than Note style default applies to that level in every note style and replaces the style's own look for it: Technical's second-level headings set to Shaded band, for example, have a band and no rule above. **Rule above** is Technical's section rule: a dark rule over Heading 1 and Heading 2, and a thin, lighter rule over Heading 3. A heading straight after a `---` break shows only the break.

![An essay whose first three heading levels each have a border on the left](../media/guide/set-headings-border.jpg)
*Editorial, Heading 1 to 3 set to Left border, Reading View, light.*

![An essay whose second-level headings sit on a shaded band](../media/guide/set-headings-band.jpg)
*Editorial, Heading 2 set to Shaded band, Reading View, light.*

## Colours

### Palettes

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

### Background contrast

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

## Callouts

| Setting | Default | What it does |
|---|---|---|
| Monochrome callouts | Off | Every callout type in the muted ink. Types still differ by icon and title. |
| Callout layout | Note style default | *Note style default*: bare in Editorial, boxed in the others. *Boxed*: a tinted box in every note style. *Bare*: an icon, a thin rule and the text in every note style, with the title in bold and no box. A callout with the `bare` option (`> [!tip|bare]`) is bare whatever you choose, and drops its title too; see [Writing](writing.md#bare-callouts). |

![Callouts all in one muted grey, told apart by icon and title](../media/guide/set-callouts-mono.jpg)
*Technical, Monochrome callouts on, Reading View, light.*

![Callouts as an icon, a thin rule and text, with bold titles](../media/guide/set-callouts-bare.jpg)
*Technical, Callout layout Bare, Reading View, light.*

## Embedded notes

| Setting | Default | What it does |
|---|---|---|
| Seamless embedded notes | Off | Embedded notes, sections and blocks read as part of the page, with no rule, indent or label. For one note only, add `composure-embed-seamless` to its `cssclasses`; see [Writing](writing.md#seamless-embeds). |

## Properties

| Setting | Choices (default first) | What it does |
|---|---|---|
| Properties display | List, Strip | How a note's Properties are laid out when unfolded: one property per row, or the properties flowing as one wrapping line of small capital names and their values. The folded line and folding stay the same. For one note, add `composure-properties-strip` or `composure-properties-list` to its `cssclasses`; see [Writing](writing.md#properties-as-a-strip). |

## Diagrams and tables

| Setting | Choices (default first) | What it does |
|---|---|---|
| Diagram alignment | Centred, Left | Where a Mermaid diagram narrower than the text sits. Wide diagrams always fit the text. |
| Table alignment | Note style default, Left | Where a table narrower than the text sits. **Note style default** centres it, except in Technical, which keeps tables at the left with the text; **Left** puts tables at the left in every note style. A note with `composure-table-center` in its `cssclasses` keeps its tables centred either way; see [Writing](writing.md#tables). |

## Setting ids

The names in the theme's settings contract, which Composure Companion saves your choices under. The ids are stable: from version 1.0, renaming one is a breaking change.

| Setting | Id |
|---|---|
| Everyday width, Technical width, Editorial width, Portfolio width | `composure-width-everyday`, `composure-width-technical`, `composure-width-editorial`, `composure-width-portfolio` |
| Font | `composure-font` |
| Heading font | `composure-heading-font` |
| Serif font | `composure-serif-font` |
| Line spacing | `composure-user-line-spacing` |
| Text width | `composure-user-width-scale` |
| Link colour | `composure-user-link` |
| Page title | `composure-title` |
| Heading 1, 2, 3 | `composure-h1-treatment`, `composure-h2-treatment`, `composure-h3-treatment` |
| Light palette, Dark palette | `composure-palette-light`, `composure-palette-dark` |
| Light and Dark background contrast | `composure-chrome-light`, `composure-chrome-dark` |
| Monochrome callouts | `composure-callouts-monochrome` |
| Callout layout | `composure-callouts-boxed`, `composure-callouts-bare` |
| Seamless embedded notes | `composure-embed-seamless` |
| Properties display | `composure-properties-display` |
| Diagram alignment, Table alignment | `composure-diagram-align`, `composure-table-align` |

A choice is applied as a class on the app's `body`, for example `composure-palette-light-graphite`, `composure-palette-dark-flexoki` or `composure-properties-display-strip`, and a snippet may use those classes too. Line spacing, Text width and Link colour are CSS variables (`--composure-user-line-spacing`, `--composure-user-width-scale`, `--composure-user-link`), so without the plugin a [CSS snippet](https://help.obsidian.md/snippets) can set them on `body`; the other settings need the plugin.

Next: [Companion plugin](companion-plugin.md)
