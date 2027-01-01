# Writing

[Guide index](README.md) · Previous: [Note styles and width](presentations.md) · Next: [Images](images.md)

Ordinary Markdown is all you need. This page shows how each element looks and the few places where Composure adds an option you can type.

## Headings and the page title

Six heading levels are told apart by size, weight, case and rules, never by colour, so the hierarchy still reads in greyscale and in print. Headings and the page title are set in Public Sans in Technical notes, in the text font in Everyday notes, and in a serif (Source Serif 4) in Editorial and Portfolio notes; Editorial's third-level headings are small capital labels in the text font, and Portfolio's title, first- and third-level headings are italic. Body text is Inter, except in Portfolio, whose body text is the serif; there Properties, tables and callouts stay in Inter.

![Six heading levels with a paragraph under each: a centred serif first level with a short rule, a centred opening paragraph, a serif second level and a small capital third level, down to a small sixth level](../media/guide/headings-reading-light.jpg)
*Editorial, Reading View, light.*

![The same headings while editing](../media/guide/headings-live-light.jpg)
*Editorial, Live Preview, light.*

The file name above the note is Obsidian's inline title. [Settings](settings.md#essentials) can make it a small label; Obsidian's own **Show inline title** setting hides it.

## Bold and italic

Running text is set a little quieter than the headings, so that **bold** and *italic* stand out from it: both are brighter in dark notes and darker in light ones, and bold is heavier too. Inside a heading, a link, a highlight, a callout title or a done task, they keep the colour of the words around them. Printed text stays at full strength.

## Quotations

A quotation sits on a light fill with a rule on its left. Portfolio sets it a little larger, in the serif's italic. A quote inside a quote keeps a plain rule.

![Quotations on a light fill with a rule on the left, two of them with a small attribution underneath](../media/guide/quotes-editorial.jpg)
*Editorial, Reading View, light.*

![The same quotations in Portfolio, larger and in italic](../media/guide/quotes-portfolio.jpg)
*Portfolio, Reading View, light.*

### Crediting a quotation

End the quotation with a one-item list, or put the name in `<cite>`:

```markdown
> Travel is fatal to prejudice, bigotry, and narrow-mindedness.
> - Mark Twain

> The world is a book, and those who do not travel read only one page.
> <cite>Attributed to Augustine</cite>
```

Both are set small and muted under the quotation, and the list form gets a dash in place of its bullet. A quotation that ends in a longer list is left as a list.

In Live Preview the list form shows as typed (`- Mark Twain`), because Obsidian does not draw lists inside plain quotations there. Reading View and PDF export show the attribution. `<cite>` looks the same in both views.

### Featured quotes

For the odd quotation that should stand out, write a quote callout with `feature` after the pipe. It works in any note style and is meant to be used sparingly.

```markdown
> [!quote|feature]
> The world is a book, and those who do not travel read only one page.
> - Augustine
```

![A featured quote in larger italic type between two quotation marks in the margins, with an attribution below](../media/guide/quotes-featured.jpg)
*Editorial, Reading View, light. An ordinary quote callout is above it for comparison.*

It has no rule, fill, icon or title. A featured quote that folds (`> [!quote|feature]-`) keeps its title, which holds the fold arrow. Its attribution shows in both views. Like a hero image, a featured quote stands on its own at the top level of the note: inside another callout, `feature` is ignored and the quote is an ordinary quote callout (with `bare` as well, an ordinary bare callout). Inside a plain `>` quotation it is still featured.

## Lists and tasks

Bullets are round in every note style, and nested levels hang from a faint guide line. Technical sets list items a little closer together than Editorial and Portfolio. Completed tasks are ticked and muted, but not struck through, so a finished step stays easy to read. To bring the line back, add a CSS snippet with `.markdown-preview-view, .markdown-source-view { --checklist-done-decoration: line-through; }`.

![Bulleted, numbered and task lists with round bullets](../media/guide/lists-editorial.jpg)
*Editorial, Reading View, light.*

![The same lists, set a little tighter](../media/guide/lists-technical.jpg)
*Technical, Reading View, light.*

## Tables

Tables have a shaded header and a line between rows, and are only as wide as their content needs.

![Tables with a shaded header row and horizontal lines between rows](../media/guide/tables-editorial.jpg)
*Editorial, Reading View, light.*

### Table styles

A note can change how all of its tables look by adding any of these classes to `cssclasses`. They combine freely.

| Class | What it does |
|---|---|
| `composure-table-numbers` | A row number at the start of each row |
| `composure-table-striped` | Every other row lightly shaded |
| `composure-table-grid` | A border around every cell |
| `composure-table-tabular` | Figures of equal width, so columns of numbers line up |
| `composure-table-small` | Smaller text and tighter cells, to fit more columns |
| `composure-table-nowrap` | Cells never wrap; a table too wide for the note scrolls sideways. In print and PDF export the cells wrap, so the table fits the page |
| `composure-table-center` | A table narrower than the text is centred, as it is in Everyday, Editorial and Portfolio |
| `composure-table-left` | A table narrower than the text sits at the left, as it does in Technical |
| `composure-table-wide` | A table that cannot fit the text may grow wider than it, as it does in Portfolio |
| `composure-table-contained` | A table never grows wider than the text; one that cannot fit scrolls sideways |

```yaml
---
cssclasses:
  - composure-editorial
  - composure-table-numbers
  - composure-table-striped
  - composure-table-tabular
---
```

![A table of figures with numbered rows, alternate rows shaded and the numbers aligned](../media/guide/table-styles.jpg)
*Editorial with `composure-table-numbers`, `composure-table-striped`, `composure-table-tabular` and `composure-wide`, Reading View, light.*

Where a narrow table sits and whether a wide one may leave the text column depend on the note style: Everyday, Editorial and Portfolio centre their tables, Technical has them at the left, and only Portfolio lets wide ones grow. The last four classes change that for one note.

A wide table grows only as far as its columns need: up to 1100px, or the whole pane in Technical, and never past the pane. If that is still too narrow, it scrolls sideways. A table that fits the text stays as it is. Wide tables need Obsidian's Readable line length on; print and PDF export fit every table to the page.

To give every note of a style the same tables, switch the looks on for that style in [Settings](settings.md#tables-and-embeds): gridlines and stripes for all Technical notes, say. A note's own classes then add to them. To leave the vault's looks out of one note, add `composure-table-plain`: its tables have only the looks the note names itself. It does not change where tables sit or how wide they may be; the four classes above do.

These classes also reach tables that plugins draw as ordinary tables:

- A table from a Dataview `TABLE` query looks like the note's Markdown tables and takes every class except the four for position and width, because it always fills the width of the text.
- Bases table views take the stripes, gridlines, aligned figures and small text. The other classes do not apply to them.

## Code

Code sits on a neutral surface with restrained syntax colours that keep enough contrast to read, in both modes. Inline code is a muted red. The copy button is Obsidian's own.

![Code blocks in several languages on a pale grey surface](../media/guide/code-technical-light.jpg)
*Technical, Reading View, light.*

![Code blocks in dark mode](../media/guide/code-editorial-dark.jpg)
*Editorial, Reading View, dark.*

## Links, rules, footnotes and tags

A `---` break is a thin rule across the text, and in Editorial a short centred one. Links are underlined, so they do not depend on colour alone. A link to a note that does not exist yet has a red dotted underline. External links carry a small arrow. Tags are outlined.

![A short centred rule, text with footnote markers, and outlined tags](../media/guide/links-tags.jpg)
*Editorial, Reading View, light.*

## Callouts

Callouts take the note's style. In Everyday, Technical and Portfolio notes they are boxed: a coloured rule on the left, a faint tint of the same colour, and an icon and title. They are compact in Technical and roomier in Portfolio. In Editorial notes they are [bare](#bare-callouts), like a note in the margin. Folding and nesting work as usual.

![Callouts of several types, each with a coloured rule, a faint tint and an icon beside its title](../media/guide/callouts-light.jpg)
*Technical, Reading View, light.*

![The same callouts in dark mode](../media/guide/callouts-dark.jpg)
*Technical, Reading View, dark.*

### Bare callouts

A bare callout has no box and no tint: just the icon in a column of its own, a thin rule and the text. Editorial notes set every callout this way, with its title in bold.

![Callouts of several types, each an icon, a thin rule and a bold title over the text, with no tint](../media/guide/callouts-editorial.jpg)
*Editorial, Reading View, light.*

To make one callout bare in any note style, and drop its title too, add `bare` after the callout type:

```markdown
> [!tip|bare]
> Keep a copy of the configuration before you upgrade.
```

![Callouts shown as an icon, a thin coloured rule and text, without titles or tints](../media/guide/callouts-bare.jpg)
*Editorial, Reading View, light.*

`bare` can share the option text with other words, separated by spaces. A callout that folds (`> [!tip|bare]-`) keeps its title, which holds the fold arrow. Patchwork collages keep their own layout.

### Boxed callouts

Editorial's callouts are bare. To keep one in the tinted box of the other note styles, add `boxed` after the callout type:

```markdown
> [!tip|boxed]
> Keep a copy of the configuration before you upgrade.
```

![An Editorial note whose callouts are bare, except a tip, a warning and a folding question in tinted boxes](../media/guide/callouts-boxed.jpg)
*Editorial, Reading View, light.*

`boxed` changes nothing in the other note styles, whose callouts are boxed already. A callout with both options (`> [!note|boxed bare]`) is bare. A callout inside a boxed one follows the note: in Editorial it is bare unless it has `boxed` too.

## Properties

Properties read as a quiet block of metadata under a small capitals label, closed by a hairline at the width of the text. Nothing is hidden or disabled: editing, **Add property** and folding work as they do without Composure.

![A note's properties of many types listed under a small PROPERTIES label](../media/guide/properties.jpg)
*Editorial, Reading View, light.*

### Properties as a strip

Properties can also be laid out as a strip: one line under the title that wraps, with each property's name in small capitals and its value beside it, like the status line of a specification. Choose it for the whole vault with **Properties display** in [Settings](settings.md#essentials), or for one note with a class in its `cssclasses`:

| Class | Properties of this note |
|---|---|
| `composure-properties-strip` | As a strip, whatever the setting. |
| `composure-properties-list` | As a list, one per row, whatever the setting. |

A note's class beats the setting, and the setting beats the default, List. An embedded note follows the note that shows it, though Obsidian does not show an embed's Properties anyway.

The strip changes only the unfolded properties. The folded line, with its count, and folding itself are the same as in the list. Everything else still works: click a value to edit it, click the icon before a name for the property's menu (type, cut, copy, paste, remove), click a name to rename it, and use **Add property** at the end of the strip. A long value wraps within its own place, and a name always stays beside its value. On a phone most properties take a line each.

`cssclasses` itself is left out of the strip, because it is the note's setup rather than its data. Edit it in the list (add `composure-properties-list` for a moment, or choose List in Settings), in Source mode, or with the Composure Companion's menus.

![Properties as one wrapping line of small capital names and values under a Technical note's title](../media/guide/properties-strip.jpg)
*Technical, Properties as a strip, Live Preview, light.*

Properties are not part of a PDF export, as a list or as a strip.

## Embedded notes

An embedded note, section or block (`![[Note]]`, `![[Note#Heading]]`, `![[Note#^block]]`) is set apart by a thin rule on its left, with the note's name as a small label. It takes the note style of the note that embeds it.

![Embedded notes, each with a thin grey rule on the left and a small title](../media/guide/embeds.jpg)
*Editorial, Reading View, light.*

### Seamless embeds

When a document is assembled from other notes, the embedded text can read as part of the page instead. Add `composure-embed-seamless` to the note's `cssclasses`:

```yaml
---
cssclasses:
  - composure-editorial
  - composure-embed-seamless
---
```

![Embedded text that reads as part of the page, with no rule, indent or label](../media/guide/embeds-seamless.jpg)
*Editorial with `composure-embed-seamless`, Reading View, light.*

The rule, the indent and the label go, and the embedded text keeps the same edge and paragraph spacing as the text around it. Point at an embed to see a dashed outline and Obsidian's open-link button. To make every note of a style behave this way, switch on **Seamless embeds** for that style in [Settings](settings.md#tables-and-embeds); `composure-embed-framed` then gives one note its rule, indent and label back. Images, audio, video and PDF embeds are not affected.

## Diagrams, maths and HTML

Mermaid diagrams are drawn in the theme's ink, rules and fills, in light and dark. A diagram narrower than the text sits centred; **Diagram alignment** in [Settings](settings.md#page-elements) can put it at the left instead. Maths takes the colour of the text. Raw HTML in a note stays legible.

![A Mermaid flowchart and sequence diagram drawn in greys](../media/guide/mermaid.jpg)
*Editorial, Reading View, light.*

Next: [Images](images.md)
