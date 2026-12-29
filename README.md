# Composure

![Composure: one theme, many forms. Four Obsidian notes, a weekend list in Everyday, a release checklist in Technical, a travel essay in Editorial and a Havana photo journal in Portfolio, each shown half in light mode and half in dark](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/01-hero.jpg)

Your vault is not one kind of writing, so why should every note look the same? Composure is a theme for [Obsidian](https://obsidian.md) with four note styles you can mix note by note: **Everyday**, the default, for lists, plans and quick notes; **Technical** for runbooks and reference; **Editorial** for essays and long reads; and **Portfolio** for journals full of photographs. Each note can also choose its width: a comfortable reading column, a wider one, or the whole pane.

All of them share one calm, typographic look, grounded in the way good books and manuals are set. Headings are told apart by size, weight and rules, not by colour, so a note reads as well in dark mode, in greyscale or printed as it does on screen. Quotations, callouts, tables, code and images are each drawn with care, in three colour palettes, in light and dark.

Choosing is easy. The [Composure Companion](https://github.com/rztaylor/composure-companion) plugin puts Style and Width buttons on every note and gives palettes, fonts and spacing a settings page. Without it, a note chooses its style with one line in its properties. Either way nothing locks you in: the theme is plain CSS, with no scripts, network requests or tracking.

> **New:** Composure and its plugin, Composure Companion, are both in Obsidian's community directory: [the theme](https://community.obsidian.md/themes/composure), [the plugin](https://community.obsidian.md/plugins/composure-companion). Tested on macOS. See [Install](#install).

## Four note styles

### Everyday, for lists, plans and quick notes

Every note starts here, with nothing to set up. Headings are small and bold, lines are tight, and done tasks step back so you can see what is left.

![A weekend list in Everyday: tasks, a shopping list and a small table, half in light mode and half in dark](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/listing/02-everyday%402x.jpg)

### Technical, for runbooks and reference

A rule above every section, compact tables and clear code make a long note quick to scan. The column is wider by default, so there is room for detail.

![A release checklist in Technical, with a callout, a table and code, half in light mode and half in dark](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/listing/03-technical%402x.jpg)

### Editorial, for essays and long reads

Set like a journal: a centred serif title, a quiet opening paragraph and a comfortable column. Callouts lose their box, so they sit beside the prose like notes in a margin.

![A travel essay in Editorial, with a serif title, a featured quotation and a callout, half in light mode and half in dark](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/listing/04-editorial%402x.jpg)

### Portfolio, for photo journals

Set like a photobook: serif italics, a narrow column of text, and pictures that run wider than the words.

![A Havana photo journal in Portfolio, its pictures wider than the text, half in light mode and half in dark](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/listing/05-portfolio%402x.jpg)

## Every note chooses its own style

Keep a release checklist beside a travel journal and let each look the part, even side by side in split panes. The choice lives in the note itself, in Obsidian's own `cssclasses` property, so it travels with the note and survives a change of theme. A note that says nothing is Everyday.

![Two notes in split panes, a release checklist in Technical and a Havana photo journal in Portfolio, with the three lines of properties that choose a style](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/09-mix.jpg)

## A width for every note

A long read wants a narrow column; a runbook full of tables and wide code wants room. Pick **Standard**, a reading column (about 72 characters a line, narrower in Editorial and Portfolio), **Wider**, or **Full width**, which fills the pane. Technical notes start Wider; the others start Standard. Width is chosen the same way as the style, with `composure-standard`, `composure-wide` or `composure-full` in `cssclasses`, and any width goes with any style. Change each note style's default width in the [settings](docs/user/settings.md).

![The same Technical runbook, zoomed out, at Standard, Wider and Full width: the diagram, the terminal screenshot and the table grow with the width](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/11-widths.jpg)

## Hierarchy from type, not colour

Technical draws a rule above every section heading, so a long reference note can be scanned in seconds. Editorial reads like a journal: a centred serif title over a short rule, serif headings and a quiet opening paragraph. Portfolio is set like a photobook: a centred serif italic title, centred headings and serif text in a narrow column, with no rules at all. Everyday notes keep it plain: small bold headings, no rules. The text is Inter; Technical's headings are Public Sans and the serif is Source Serif 4, both built into the theme.

![The opening of the same note in Everyday, the default, and in Technical, Editorial and Portfolio, each cut along a diagonal from light mode to dark](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/02-typography.jpg)

## Quotations with a voice

End a quotation with a name and it becomes a small, muted attribution. Mark one quote as featured, with `> [!quote|feature]`, and it is set large and in italic between quotation marks that hang in the margins. Portfolio sets every quotation in italic; Technical keeps them compact and upright.

![The Markdown for a quotation with an attribution and for a featured quote, beside how they look in Editorial, half dark and half light](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/03-quotes.jpg)

## Callouts that keep their composure

Callouts are square, lightly tinted and calm, in every colour Obsidian gives them, and they stay readable in dark mode. If you would rather have less colour, one setting makes them monochrome. In Editorial they are bare, with no box at all: just an icon, a thin rule and the text. Add `bare` to any callout, or choose it for every note, to get the same look elsewhere.

![The Markdown for a tip and a warning callout, beside how they look in Technical, half light and half dark](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/04-callouts.jpg)

## Lists you can tick off at a glance

Nested levels hang from a faint guide line. Finished tasks are ticked and muted, so what is left to do stands out, and what was done stays easy to read. Technical sets its lists a little closer together, to fit a long checklist on one screen.

![A task list in plain Markdown, beside how it looks in Editorial, half dark and half light](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/05-lists.jpg)

## Tables and code, clear and precise

Tables take the width they need, with ruled headers and figures that line up. Seven optional classes add row numbers, stripes, a grid, smaller text and more, one note at a time. Code sits on a quiet panel with restrained syntax colours.

![A Markdown table, beside how it looks in Editorial with a code block below, half dark and half light](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/06-tables.jpg)

## Photographs get the room they deserve

In Portfolio, pictures break out of the text column and run wider than the words, while the text keeps a comfortable line length. Put two images on one line and they sit side by side. Add `|hero` to an image, in any style, and it runs the full width of the pane. It is the image link you already write, and an image you sized yourself keeps its size.

If you use [Patchwork](https://github.com/rztaylor/Patchwork), its galleries and collages are styled to match.

![A Havana photo journal in Portfolio, its panorama wider than the text, half in light mode and half in dark, with four notes on how images behave](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/07-images.jpg)

## Three palettes, each in light and dark

Slate, the default, is cool blue-grey. Graphite is neutral, for those who want no tint at all. Flexoki is warm paper and ink, after [Steph Ango's palette](https://stephango.com/flexoki). Choose one for light mode and another for dark. A palette changes colours only, never sizes or spacing, and Obsidian's accent colour still works.

![The same note in the Slate, Graphite and Flexoki palettes, each split between light and dark](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/08-palettes.jpg)

## At the desk, on the phone, on paper

The styles hold in a narrow pane and at phone width, and a PDF export prints on white with the page as the measure, whatever mode you were in.

![An essay in the full Obsidian window, two notes at phone width and the first page of a PDF export](https://raw.githubusercontent.com/rztaylor/Composure/main/docs/media/deck/10-everywhere.jpg)

## Make it yours

Composure looks right with no settings at all. To make it your own, use the [Composure Companion](https://github.com/rztaylor/composure-companion) plugin. Its settings page has:

- the page title, Properties as a list or a one-line strip, and the three palettes, chosen separately for light and dark;
- gridlines, stripes and the other table looks, and seamless embeds, for every note of a style;
- monochrome callouts, and whether small diagrams sit centred or at the left;
- the sans-serif and serif fonts, text width and line spacing;
- how the sidebars sit against the note, including true black for OLED screens, and the link colour.

Each note style keeps its own width, headings and callouts: a note changes its width with a class, not a setting.

It also respects Obsidian's own settings: accent colour, font size, a font chosen in Appearance, and Readable line length. [Every setting, with pictures](docs/user/settings.md).

## Install

In Obsidian, open **Settings → Appearance → Themes → Manage**, search for **Composure** and select **Install and use**. Or start from [its page in the directory](https://community.obsidian.md/themes/composure).

For the Style and Width buttons and the settings page, add the plugin too: **Settings → Community plugins → Browse**, search for **Composure Companion**, then **Install** and **Enable**.

To add the theme by hand instead:

1. Download `theme.css` and `manifest.json` from the [latest release](https://github.com/rztaylor/Composure/releases/latest).
2. Put both in a folder named `Composure` inside your vault's `.obsidian/themes/` folder.
3. In Obsidian, open **Settings → Appearance** and choose **Composure** under Themes.

## Quick start

Every note is Everyday, the default, until you say otherwise. To change one, add a class to its `cssclasses` property:

```yaml
---
cssclasses:
  - composure-technical
---
```

| Write | To |
| --- | --- |
| `composure-technical` in `cssclasses` | Use Technical for this note |
| `composure-editorial` | Use Editorial |
| `composure-portfolio` | Use Portfolio |
| `composure-standard`, `composure-wide`, `composure-full` | Choose the note's width |
| `> - Name` as the last line of a quote | Add an attribution |
| `> [!quote\|feature]` | Feature a quote |
| `> [!tip\|bare]` | Set one callout as icon, rule and text |
| `![[photo.jpg\|hero]]` | Run an image the full width of the pane |
| `composure-table-striped` and six more in `cssclasses` | Style the note's tables |

Rather not type any of this? The [Composure Companion](https://github.com/rztaylor/composure-companion) plugin adds Style and Width buttons to every note's header, and commands to the command palette.

The [user guide](docs/user/README.md) covers everything else, with screenshots and examples to copy: [note styles and width](docs/user/presentations.md), [writing](docs/user/writing.md), [images](docs/user/images.md), [PDF export and phones](docs/user/export-and-mobile.md), [settings](docs/user/settings.md), the [companion plugin](docs/user/companion-plugin.md) and [known limits](docs/user/limits.md).

## Compatibility

- **Obsidian 1.4.5 or later.** That minimum comes from research into the features the theme uses; only 1.15.1 and 1.16.2 have been tested.
- **Installer:** some colours need the browser engine of an Obsidian installer from about 1.2.7 or later (confirmed with 1.4.5). The engine comes with the installer, not with in-app updates, so if you have updated for years without reinstalling, download a fresh installer.
- **Desktop:** tested on macOS. Windows and Linux are untested.
- **Mobile:** phone-width layouts are checked in Obsidian's mobile emulation only; real phones and tablets are untested. iOS needs 16.5 or later for everything the theme uses.
- **Plugins:** the theme works without any. Composure Companion is the easy way to choose styles, widths and settings. Patchwork (1.1.2 or later) and Dataview tables are styled to match.

The pictures on this page are built from screenshots of Obsidian 1.15.1 on macOS; the headings and notes around them are added. The full list of limits is in the [user guide](docs/user/limits.md).

## Problems and ideas

Please [open an issue](https://github.com/rztaylor/Composure/issues/new/choose): there is a short form for something that looks wrong and one for ideas. Problems with the companion plugin's menus or settings page go to [its own repository](https://github.com/rztaylor/composure-companion/issues).

## Development

The theme is built from partials in `src/` into `theme.css`. To build it, run the checks, try it in the test vault or cut a release, see the [development guide](docs/dev/guides/Development.md). Changes are listed in the [changelog](CHANGELOG.md).

## Licence and credits

The theme: [MIT](LICENSE), © 2026 Robert Taylor.

- **Public Sans**, embedded in `theme.css` for Technical's headings and as a text fallback: © 2015 The Public Sans Project Authors, [SIL Open Font License 1.1](src/fonts/OFL.txt). The full licence travels inside `theme.css`.
- **Source Serif 4**, embedded in `theme.css` as "Composure Serif" for the note styles that use a serif: © 2014–2023 Adobe, with Reserved Font Name "Source", [SIL Open Font License 1.1](src/fonts/SourceSerif4-OFL.txt). Subset and renamed, as the licence asks of a modified version; the full licence travels inside `theme.css`.
- **Inter**, used for note text, is the copy Obsidian ships; Composure does not include it.
- **Flexoki** colour values, used by the Flexoki palette: © 2023 Steph Ango, [MIT](https://github.com/kepano/flexoki/blob/main/LICENSE). The notice travels inside `theme.css`.
- **Photographs** in `composure-test-vault/images` and in the pictures on this page: © 2026 Robert Taylor, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (credit, non-commercial), not MIT. See [the notice](composure-test-vault/images/LICENSE.md). The k9s screenshots in `composure-test-vault/images/k9s/` are Apache-2.0, with their licence beside them.
