# Composure user guide

Composure is a theme for [Obsidian](https://obsidian.md) that makes notes read like published documents. It has four note styles: Everyday, the default, and Technical, Editorial and Portfolio, which a note chooses for itself. This guide shows what each one looks like, what to type to get it, and where the limits are.

![Three notes in Obsidian with Composure, each half in light mode and half in dark: a Technical runbook, an Editorial essay and a Portfolio travel journal](../media/composure-listing@2x.png)
*Technical, Editorial and Portfolio, light and dark. A composed image made from Obsidian screenshots.*

## Pages

1. [Note styles and width](presentations.md): the four note styles, when to use each, how a note chooses one, and how wide it is.
2. [Writing](writing.md): headings, quotations, lists, tables, code, callouts, properties, embedded notes and diagrams.
3. [Images](images.md): sizes, stacking, side by side, hero images, captions and Patchwork galleries.
4. [PDF export, narrow panes and phones](export-and-mobile.md).
5. [Settings](settings.md): the vault-wide choices in the optional companion plugin, palettes and background contrast.
6. [Companion plugin](companion-plugin.md): choose a note style from a menu instead of typing a class.
7. [Known limits](limits.md): what does not work, what differs between views, and what has not been tested.

## In one minute

1. In **Settings → Appearance → Themes → Manage**, search for **Composure** and select **Install and use**. Every note now uses Everyday, the plain note style for notes without a class.
2. To give one note a different note style, add a class to its `cssclasses` property:

   ```yaml
   ---
   cssclasses:
     - composure-technical
   ---
   ```

   Use `composure-technical`, `composure-editorial` or `composure-portfolio`. To give every note without a class the same style, see [A default for the whole vault](presentations.md#a-default-for-the-whole-vault).
3. Prefer menus to typing? The [companion plugin](companion-plugin.md) chooses styles and widths for you, and holds the [settings](settings.md). The theme also works without it.

## About the pictures

Every screenshot in this guide is the real theme in Obsidian 1.15.1 on macOS, taken in the theme's test vault. Each caption names the note style, the view (Reading View or Live Preview) and the mode (light or dark). Phone-width pictures use Obsidian's mobile emulation on a desktop, not a real phone. The photographs in them are the author's, licensed [CC BY-NC 4.0](../../composure-test-vault/images/LICENSE.md).

Composure has been tested on macOS only. See [Known limits](limits.md) for what that means on Windows, Linux, iOS and Android.
