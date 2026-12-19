# Note styles and width

[Guide index](README.md) · Next: [Writing](writing.md)

A note style is a complete look for one note: its rhythm, its heading treatments and how much room pictures get. There are three. A note style changes only how a note looks, never what it contains.

## The three note styles

| | Technical | Editorial (the default) | Portfolio |
|---|---|---|---|
| Good for | Runbooks, specifications, meeting and reference notes | Essays, journals, general notes | Travel and photo journals, galleries, visual notes |
| Class | `composure-technical` | `composure-editorial` | `composure-portfolio` |
| Line height | 1.5 | 1.65 | 1.7 |
| Headings | Strong rule under H1, shaded band behind H2, rule under H3 | Thin rule under H1, plain H2, subtle rule under H3 | Plain headings throughout |
| Details | Square bullets, compact tables and callouts | Round bullets, understated quotations | Larger italic quotations, more room around images, images may be wider than the text |

### Technical

Dense and easy to scan. The shaded band behind each second-level heading makes sections easy to find when you scroll a long runbook.

![A runbook: a title, a first-level heading with a strong rule, second-level headings on shaded bands, a numbered list and a code block](../media/guide/technical-reading-light.jpg)
*Technical, Reading View, light.*

### Editorial

The calm default, used by every note that has no Composure class. Structure comes from a thin rule and plain headings, with more space between lines and before headings.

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

![The runbook in Live Preview, with the same rules and bands as in Reading View](../media/guide/technical-live-light.jpg)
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

- A note without a Composure class uses Editorial, or the default note style you chose in [Settings](settings.md).
- Class names are case-sensitive: `composure-technical`, not `Composure-Technical`.
- Other classes in `cssclasses` are left alone.
- If a note lists more than one note style class, Portfolio wins over Technical, and Technical over Editorial.

## Each note keeps its own style

Note styles belong to notes, not to the vault, so two notes open side by side each keep their own look.

![Two notes side by side: a Technical runbook on the left and a Portfolio travel journal on the right](../media/guide/split-technical-portfolio.jpg)
*Technical (left) and Portfolio (right) in a split, Reading View, light.*

An embedded note (`![[Note]]`) takes the note style of the note that embeds it, so one page keeps one rhythm. A hover preview shows the linked note in its own style.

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

- A note without a width class uses its note style's default width: Wider for Technical, so code, tables and diagrams have room, and Standard for Editorial and Portfolio. A note without a note style class uses the default note style's width. Each note style's default can be changed in [Settings](settings.md).
- If a note lists several width classes, Full wins over Wider, and Wider over Standard.
- Embedded notes follow the note that embeds them.
- Width classes apply while Obsidian's **Readable line length** setting is on. With it off, every note fills the pane in every note style, as it does without Composure.
- In Portfolio, images may be wider than the text at any of these widths. See [Images](images.md).

Next: [Writing](writing.md)
