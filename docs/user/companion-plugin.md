# Companion plugin

[Guide index](README.md) · Previous: [Settings](settings.md) · Next: [Known limits](limits.md)

Composure needs no plugin: a note style is a class in a note's `cssclasses`. **[Composure Companion](https://github.com/rztaylor/composure-companion)** is an optional plugin, in its own repository, for choosing that class from a menu instead of typing it, and for keeping Properties out of the way.

> The plugin's menus and commands still say "presentation", the earlier name for a note style; a coming version renames them.
>
> The companion plugin is **not released yet** and is not in Obsidian's community directory. This page describes its current development version (0.1.0); details may change before its first release. Its own README is the full reference.

## Choosing a note style and a width

Every Markdown note gets a layout icon in its header, labelled **Presentation**. It opens a menu in two parts, one for the note style and one for the width:

- **Presentation**: Use default, Technical, Editorial, Portfolio.
- **Width**: Use default, Standard, Wider, Full width.

Each part ticks the note's own choice, or Use default when it has none.

![The Style menu open from a note's header, listing the note styles and the Properties layouts](../media/guide/plugin-menu.jpg)
*The Style menu on an Editorial note, light. Obsidian's own menus (native menus off).*

The same choices are at the end of the file menu (right-click a note in the file explorer, or the note's More options menu) and in the command palette:

- Use default presentation
- Use Technical presentation
- Use Editorial presentation
- Use Portfolio presentation
- Use default width
- Set width: Standard
- Set width: Wider
- Set width: Full width
- Choose presentation and width…

After a choice, a short notice says what happened, for example "Presentation: Technical", or why nothing was written.

## What it writes

The plugin edits only the Composure classes in the `cssclasses` of the note you chose it for, and only when you choose. It writes nothing when Obsidian starts or when a note opens. Everything it does, you can do by hand in the note's Properties.

Obsidian rewrites a note's whole properties block when any plugin changes a property. On the first write to a note it may tidy the YAML: comments in the properties are removed, unneeded quotes are dropped, and `[a, b]` lists become one item per line. If the exact formatting of a note's properties matters to you, edit `cssclasses` by hand in that note.

A value the plugin cannot read safely (a number, or text with a comma, in `cssclasses`) is refused with a notice and the note is left unchanged.

## Theme settings

**Settings → Composure Companion** also holds every Composure setting: each note style's default width, fonts, line spacing, text width, link colour, headings, palettes, background contrast, callouts, embedded notes, and diagram and table alignment. They are described on the [Settings](settings.md) page. They apply only while Composure is the active theme, write nothing to notes, and a setting left at its default changes nothing.

## Properties display

Under **Settings → Composure Companion**. These options change only what is shown; nothing is written to a note.

- **Fold properties when a note opens** (on by default).
- **A rule per property**: Always shown, Shown if not empty, or Never shown, plus a rule for every other property. By default `cssclasses` is Never shown, so the class you chose stays out of sight.
- **Show all**, at the end of the Properties heading line, shows every property until you switch it back.

![The Properties heading of a note folded to one line](../media/guide/plugin-properties.jpg)
*Properties folded by the plugin, Editorial, Reading View, light.*

## Limits

Tested on macOS with Obsidian 1.15.1 only, and on phones only in desktop mobile emulation. See the plugin's [README](https://github.com/rztaylor/composure-companion#known-limits) for its full list of known limits.

Next: [Known limits](limits.md)
