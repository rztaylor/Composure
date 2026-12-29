# Companion plugin

[Guide index](README.md) · Previous: [Settings](settings.md) · Next: [Known limits](limits.md)

Composure needs no plugin: a note style is a class in a note's `cssclasses`. **[Composure Companion](https://github.com/rztaylor/composure-companion)** is an optional plugin, in its own repository, for choosing that class from a menu instead of typing it, for changing the theme's settings, and for keeping Properties out of the way.

> To install it, open **Settings → Community plugins → Browse**, search for **Composure Companion**, then select **Install** and **Enable**. Or start from [its page in the directory](https://community.obsidian.md/plugins/composure-companion). This page describes version 1.0. Its own README is the full reference.

## First use

The first time it loads, the plugin asks where your notes get their title: from the file name, or from a heading you write. It sets [Page title](settings.md#essentials) to match, Title or Quiet. Close the question to keep the default; it is asked once, and you can change the answer in the settings.

The plugin works only while Composure is the active theme. With another theme it adds nothing, and a notice says so when it loads.

## Choosing a note style and a width

Every Markdown note gets two buttons in its header, **Style** and **Width**, each with its own menu:

- **Style**: Everyday, Technical, Editorial, Portfolio; then, under a Properties label, Vault setting, List, Strip; then Tables and embeds….
- **Width**: Standard, Wider, Full width.

The Style menu ticks the note's style, and Everyday when the note has no style class; choosing Everyday removes the style class. Under Properties, List or Strip lays out this note's Properties that way whatever the [Properties display](settings.md#essentials) setting says, and Vault setting removes the class so the note follows the setting. Tables and embeds… opens a small panel of switches for the [table styles](writing.md#table-styles) and seamless embeds: the note changes on screen as you switch, and nothing is written until you choose Done.

The Width menu ticks the width in effect: the note's own width class, or, for a note without one, its note style's default width. It has no item for the default; the command "Use the note style's default width" removes the width class. Each button's tooltip names what is in effect, for example "Style: Everyday" or "Width: Standard (default)".

![The Style menu open from a note's header: Everyday, Technical, Editorial and Portfolio, then the Properties layouts and Tables and embeds](../media/guide/plugin-menu.jpg)
*The Style menu on an Editorial note, Reading View, light. Obsidian's own menus (native menus off).*

The file menu (right-click a note in the file explorer, or the note's More options menu) has the Style and Width choices at its end; select several notes first to change them all, after a confirmation. The command palette has:

- Set note style: Everyday
- Set note style: Technical
- Set note style: Editorial
- Set note style: Portfolio
- Set width: Standard
- Set width: Wider
- Set width: Full width
- Use the note style's default width
- Set Properties layout: Vault setting
- Set Properties layout: List
- Set Properties layout: Strip
- Choose note style and width…
- Choose table styles and embeds…
- Check this note's Composure classes
- Style this block…
- Insert featured quote
- Insert credited quotation
- Insert bare callout
- Insert captioned image…
- Show or hide hidden properties

After a choice, a short notice says what happened, for example "Style: Technical", "Properties: Strip" or "Style already Technical; nothing changed", or why nothing was written.

## Checking a note's classes

A mistyped class does nothing and gives no warning. The command "Check this note's Composure classes" lists each problem with its fix: a class in the wrong case or not quite spelt right (`Composure-Technical`, `composure-wider`), several styles or widths at once, or a Composure class in the old `cssclass` property, which Obsidian ignores. Switch off any fix you do not want, then choose Apply; nothing is written before that. A fix never changes which style or width is in effect. When a class does nothing, the Style and Width menus say so and offer the check.

## Block options

In Live Preview a button appears on a top-level callout or an image while the pointer is over it (always on phones). It turns the theme's block options on or off for that block: **Bare callout** and **Boxed callout** for a callout (`> [!tip|bare]`, `> [!tip|boxed]`; choosing one removes the other), **Featured quote** for a quote callout (`> [!quote|feature]`) and **Hero image** for an image (`![[harbour.jpg|hero]]`). The same options are in the editor's right-click menu with the cursor in the block, and in the command "Style this block…". Only that one word is added or removed, as one undo step.

## Inserting a block

Four commands write the theme's Markdown for you and leave the cursor where the text goes: a [featured quote](writing.md#featured-quotes), a [quotation with its source](writing.md#crediting-a-quotation), a [bare callout](writing.md#bare-callouts) and an [image with a caption](images.md#captions). They are also under **Insert Composure block** in the editor's right-click menu.

Select some text first to turn it into the quote or callout. The captioned image asks which image in your vault to use. Each insertion is one undo step. They are not offered inside code, a table, a quotation or a callout.

If you rename or move an image that has a caption, change its path in the note as well: Obsidian does not update paths in `<figure>` markup.

## What it writes

The plugin edits only the Composure classes in the `cssclasses` of the note you chose it for (and, if you apply that fix, in its old `cssclass`); for a block option, that one word in the block; and the blocks you ask it to insert. It writes only when you choose, never when Obsidian starts or a note opens. Everything it does, you can do by hand.

Obsidian rewrites a note's whole properties block when any plugin changes a property. On the first write to a note it may tidy the YAML: comments in the properties are removed, unneeded quotes are dropped, and `[a, b]` lists become one item per line. If the exact formatting of a note's properties matters to you, edit `cssclasses` by hand in that note.

A `cssclasses` value the plugin cannot read safely (a number, true or false, a map, a list holding something other than text, or text with a comma) is refused with a notice and the note is left unchanged.

## Theme settings

**Settings → Composure Companion** also holds every Composure setting: the default note style, the page title, Properties display, the table looks and seamless embeds of each note style, palettes, monochrome callouts, diagram alignment, the sans-serif and serif fonts, text width, line spacing, background contrast and link colour. They are described on the [Settings](settings.md) page. The page has six groups: Essentials, open when the page opens, then the plugin's own Properties settings, Tables and embeds, Page elements, Fonts and text, and Colours, which start folded. A folded group names what it holds and any setting changed in it; each menu marks its default, and a changed setting has a button that restores it. They apply only while Composure is the active theme, write nothing to notes, and a setting left at its default changes nothing. **Default note style** decides the style of every note without a style class; see [A default for the whole vault](presentations.md#a-default-for-the-whole-vault).

## Properties display

Under **Settings → Composure Companion → Properties**. These options change only what is shown; nothing is written to a note.

- **Folded on open** (on by default).
- **Visibility rules**: Always shown, Shown if not empty, or Never shown, for a property or a family of them, and **Default visibility** for every property no rule matches. By default `cssclasses` is Never shown, so the class you chose stays out of sight.
  - `*` stands for any characters: `Wibble *` matches Wibble size, Wibble colour and Wibble date. Use it once, or at both ends (`*draft*`).
  - The first rule that matches decides, so put a specific rule above a broader one with **Move up** and **Move down**: `Wibble date: Always shown` above `Wibble *: Never shown` keeps the date in sight and hides the rest.
- **Show all**, at the end of the Properties heading line (or the command "Show or hide hidden properties"), shows every property until you switch it back. In the Strip layout it does not bring back `cssclasses`, which the theme leaves out of the strip; use the List layout or Source mode to see it.

![The Properties heading of a note folded to one line](../media/guide/plugin-properties.jpg)
*Properties folded by the plugin, Editorial, Reading View, light.*

## Limits

Tested on macOS only, with Obsidian 1.15.1 and 1.16.2, and on phones only in desktop mobile emulation. See the plugin's [README](https://github.com/rztaylor/composure-companion#known-limits) for its full list of known limits.

Next: [Known limits](limits.md)
