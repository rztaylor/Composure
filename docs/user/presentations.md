# Note styles and width

[Guide index](README.md) · Next: [Writing](writing.md)

A note style is a complete look for one note: its rhythm, its heading treatments and how much room pictures get. A note without a style class is Everyday, a plain look for quick notes; three more, Technical, Editorial and Portfolio, are chosen note by note. A note style changes only how a note looks, never what it contains.

## The note styles

| | Everyday (no class) | Technical | Editorial | Portfolio |
|---|---|---|---|---|
| Good for | Lists, reminders, household and quick notes | Runbooks, specifications, meeting and reference notes | Essays, journals, long reads | Travel and photo journals, galleries, visual notes |
| Class | none | `composure-technical` | `composure-editorial` | `composure-portfolio` |
| Line height | 1.55 | 1.5 | 1.65 | 1.7 |
| Headings | A modest bold title, small bold headings in the text font, no rules or fills | A compact bold title with no rule, a rule above each H2, plain bold H3 | Thin rule under H1, plain H2, subtle rule under H3 | Plain headings throughout |
| Details | Tight paragraph gaps, understated quotations | Compact tables at the left, compact callouts | Understated quotations | Larger italic quotations, more room around images, images may be wider than the text |

### Everyday

The plain default, used by every note that names no note style. The title and headings are bold and modest, in the same font as the text, with tighter lines and paragraph gaps and nothing ruled or shaded, so a shopping list or a page of reminders stays a list.

![A short note of weekend jobs: a bold title, a task list, and two small bold headings with a bulleted list and a line of text](../media/guide/everyday-reading-light.jpg)
*Everyday, Reading View, light.*

### Technical

Dense and easy to scan. A rule above each second-level heading marks where every section starts, so sections are easy to find when you scroll a long runbook. The title is compact and unruled, third-level headings are plain bold, and tables sit at the left with the text.

![A runbook: a compact title and first-level heading with no rule, a second-level heading with a dark rule above it, a numbered list and a code block](../media/guide/technical-reading-light.jpg)
*Technical, Reading View, light.*

### Editorial

Calm and made for reading. Structure comes from a thin rule and plain headings, with more space between lines and before headings.

![An essay: a title, a first-level heading with a thin rule, plain second-level headings and paragraphs](../media/guide/editorial-reading-light.jpg)
*Editorial, Reading View, light.*

### Portfolio

Text stays at a comfortable reading width while photographs may run wider. Headings carry no rules, so the pictures lead the page.

![A travel journal: a title, plain headings, an italic opening paragraph and a photograph wider than the text](../media/guide/portfolio-reading-light.jpg)
*Portfolio, Reading View, light.*

### In dark mode

Dark mode changes colours only. Sizes, spacing and structure are the same.

![The runbook in dark mode](../media/guide/technical-reading-dark.jpg)
*Technical, Reading View, dark.*

![The essay in dark mode](../media/guide/editorial-reading-dark.jpg)
*Editorial, Reading View, dark.*

![The travel journal in dark mode](../media/guide/portfolio-reading-dark.jpg)
*Portfolio, Reading View, dark.*

### While you edit

Live Preview shows the same note style as Reading View, so a note does not change shape when you start typing. A few details differ; they are listed under [Known limits](limits.md#reading-view-and-live-preview).

![The runbook in Live Preview, with the same rules above its sections as in Reading View](../media/guide/technical-live-light.jpg)
*Technical, Live Preview, light.*

## Choosing a note's style

Add one class to the note's `cssclasses` property. In Source mode it looks like this:

```yaml
---
cssclasses:
  - composure-portfolio
---
```

Or open the note's Properties, add a property named `cssclasses` and type the class as its value. The [companion plugin](companion-plugin.md) does the same from a menu.

- A note without a note style class is Everyday. There is no setting that changes this, so a note looks the same in every vault.
- Class names are case-sensitive: `composure-technical`, not `Composure-Technical`.
- Other classes in `cssclasses` are left alone.
- If a note lists more than one note style class, Portfolio wins over Technical, and Technical over Editorial.

## Each note keeps its own style

Note styles belong to notes, not to the vault, so two notes open side by side each keep their own look.

![Two notes side by side: a Technical runbook on the left and a Portfolio travel journal on the right](../media/guide/split-technical-portfolio.jpg)
*Technical (left) and Portfolio (right) in a split, Reading View, light.*

An embedded note (`![[Note]]`) takes the note style of the note that embeds it, so one page keeps one rhythm: a Technical note embedded in an Everyday note is shown as Everyday, and a note without a class embedded in a Technical note is shown as Technical. A hover preview shows the linked note in its own style.

## Width

Width is a separate choice, made the same way: add one width class to `cssclasses`. It combines with any note style.

| Class | Width |
|---|---|
| `composure-standard` | About 72 characters, at most 760px, centred (the default) |
| `composure-wide` | A wider centred column, at most 1050px |
| `composure-full` | Fills the pane from its left margin, with no maximum; you set the line length by sizing the window or pane |

```yaml
---
cssclasses:
  - composure-technical
  - composure-wide
---
```

![A runbook at the standard width, with wide margins either side in a large window](../media/guide/width-standard.jpg)
*Technical with `composure-standard`, Reading View, light, in a 1500px window.*

![The same runbook at the wider width](../media/guide/width-wide.jpg)
*Technical with `composure-wide`, Reading View, light, same window.*

![The same runbook filling the pane from its left margin](../media/guide/width-full.jpg)
*Technical with `composure-full`, Reading View, light, same window.*

- A note without a width class uses its note style's default width: Wider for Technical, so code, tables and diagrams have room, and Standard for Everyday, Editorial and Portfolio. Each note style's default can be changed in [Settings](settings.md).
- If a note lists several width classes, Full wins over Wider, and Wider over Standard.
- Embedded notes follow the note that embeds them.
- Width classes apply while Obsidian's **Readable line length** setting is on. With it off, every note fills the pane in every note style, as it does without Composure.
- In Portfolio, images may be wider than the text at any of these widths. See [Images](images.md).

Next: [Writing](writing.md)
