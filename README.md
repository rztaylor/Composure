# Composure

**One theme. Many forms.** A clean theme for [Obsidian](https://obsidian.md), grounded in classic typography, with three note styles you can mix note by note across your vault, in light and dark.

![Composure: mix three note styles across your vault, in light and dark. Three Obsidian windows, Technical, Editorial and Portfolio, each half light and half dark](docs/media/composure-listing@2x.png)

A vault is rarely just one kind of note. Composure gives each note the presentation that suits it:

- **Technical** keeps runbooks, specifications and reference notes tidy and easy to scan.
- **Editorial**, the default, gives essays and long reads room to breathe.
- **Portfolio** lets travel and photo journals shine, with images that spread wider than the text.

Hierarchy comes from type, weight, whitespace and rules rather than coloured headings, so notes read well in light, in dark, in greyscale and in a PDF. The theme is pure CSS: no scripts, no network requests, no tracking.

> **Status: in development.** Composure has not been released yet and is not yet in Obsidian's theme directory. It is tested on macOS only; see [Compatibility](#compatibility).

## The three presentations

![A runbook with a ruled title, shaded second-level headings, a numbered list and a code block](docs/media/guide/technical-reading-light.jpg)
*Technical, Reading View, light.*

![An essay with a thin rule under its first heading and plain headings below](docs/media/guide/editorial-reading-dark.jpg)
*Editorial, Reading View, dark.*

![A travel journal with plain headings and a photograph wider than the text](docs/media/guide/portfolio-reading-light.jpg)
*Portfolio, Reading View, light.*

Screenshots are Obsidian 1.15.1 on macOS, taken in the theme's test vault. More, including Live Preview, phones and PDF, are in the [user guide](docs/user/README.md).

## Install

Composure is not in the community theme directory yet. Until it is, install it by hand:

1. Download `theme.css` and `manifest.json` from this repository.
2. Put both in a folder named `Composure` inside your vault's `.obsidian/themes/` folder.
3. In Obsidian, open **Settings → Appearance** and choose **Composure** under Themes.

Once it is listed, it will be under **Settings → Appearance → Themes → Manage**: search for Composure and select **Install and use**.

## Choose a presentation for a note

Every note uses Editorial until you say otherwise. To change one note, add a class to its `cssclasses` property:

```yaml
---
cssclasses:
  - composure-technical
---
```

| Class | Presentation |
|---|---|
| `composure-technical` | Technical |
| `composure-editorial` | Editorial (the default) |
| `composure-portfolio` | Portfolio |

A note can also choose its width with `composure-standard`, `composure-wide` or `composure-full`. Each note keeps its own choices, even side by side in split panes, and a presentation never changes a note's content.

Prefer a menu? The optional **[Composure Companion](https://github.com/rztaylor/composure-companion)** plugin adds one to every note's header and to the command palette. It is not released yet. [More about the plugin](docs/user/companion-plugin.md).

## Settings

Composure works with no settings at all. If you use the [Style Settings](https://github.com/obsidian-community/obsidian-style-settings) plugin, a Composure section adds a few vault-wide choices:

- the default presentation and width for notes that have not chosen one;
- text and heading fonts, line spacing and text width;
- colour palettes (Slate, Graphite and Flexoki), chosen separately for light and dark;
- how the sidebars sit against the note, including true black for OLED screens;
- heading treatments, the page title, and callout and embed styles.

Text size is Obsidian's own Font size setting. [All settings, with pictures](docs/user/settings.md).

## User guide

The [user guide](docs/user/README.md) shows everything with screenshots and examples to copy:

- [Presentations and width](docs/user/presentations.md)
- [Writing](docs/user/writing.md): quotations and attributions, featured quotes, table styles, printed-manual callouts, seamless embeds
- [Images](docs/user/images.md): stacking, side by side, hero images, captions, Patchwork galleries
- [PDF export, narrow panes and phones](docs/user/export-and-mobile.md)
- [Settings](docs/user/settings.md)
- [Companion plugin](docs/user/companion-plugin.md)
- [Known limits](docs/user/limits.md)

## Compatibility

- **Obsidian 1.4.5 or later.** The minimum comes from research into the features the theme uses; only 1.15.1 has been tested.
- **Desktop:** tested on macOS. Windows and Linux are untested.
- **Mobile:** phone-width layouts are checked in Obsidian's mobile emulation only. Real iPhones, iPads and Android devices are untested. iOS needs 16.4 or later for everything the theme uses.
- **Plugins:** none needed. Style Settings is optional. [Patchwork](https://github.com/rztaylor/Patchwork) galleries and collages (1.1.1 or later) and Dataview tables are styled to match.
- Works with Obsidian's own settings: accent colour, font size, a font chosen in Appearance, and Readable line length.

The full list is under [Known limits](docs/user/limits.md).

## Problems and ideas

Please [open an issue](https://github.com/rztaylor/Composure/issues). Say which Obsidian version and operating system you use, the note's `cssclasses`, the view (Reading View or Live Preview) and the mode (light or dark), and add a screenshot if you can.

## Development

The theme is built from partials in `src/` into `theme.css`. To build it, run the checks, try it in the test vault or cut a release, see the [development guide](docs/dev/guides/Development.md). Changes are listed in the [changelog](CHANGELOG.md).

## Licence and credits

The theme: [MIT](LICENSE), © 2026 Robert Taylor.

- **Public Sans**, embedded in `theme.css` for headings: © 2015 The Public Sans Project Authors, [SIL Open Font License 1.1](src/fonts/OFL.txt). The full licence travels inside `theme.css`.
- **Inter**, used for note text, is the copy Obsidian ships; Composure does not include it.
- **Flexoki** colour values, used by the Flexoki palette: © 2023 Steph Ango, [MIT](https://github.com/kepano/flexoki/blob/main/LICENSE). The notice travels inside `theme.css`.
- **Photographs** in `composure-test-vault/images` and in the screenshots: © 2026 Robert Taylor, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (credit, non-commercial), not MIT. See [the notice](composure-test-vault/images/LICENSE.md). The k9s screenshots in `composure-test-vault/images/k9s/` are Apache-2.0, with their licence beside them.
