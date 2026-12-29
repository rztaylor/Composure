# Note styles and width

[Guide index](README.md) · Next: [Writing](writing.md)

A note style is a complete look for one note: its rhythm, its heading treatments and how much room pictures get. There are four. Everyday, a plain look for quick notes, is the default for a note without a style class unless you [choose another default](#a-default-for-the-whole-vault); Technical, Editorial and Portfolio are chosen note by note. A note style changes only how a note looks, never what it contains.

## The note styles

| | Everyday (the default) | Technical | Editorial | Portfolio |
|---|---|---|---|---|
| Good for | Lists, reminders, household and quick notes | Runbooks, specifications, meeting and reference notes | Essays, journals, long reads | Travel and photo journals, galleries, visual notes |
| Class | none, or `composure-everyday` | `composure-technical` | `composure-editorial` | `composure-portfolio` |
| Line height | 1.55 | 1.5 | 1.65 | 1.7 |
| Headings | A modest bold title, small bold headings in the text font, no rules or fills | A compact bold title with no rule, a rule above each H2, plain bold H3 | A centred serif title with a short rule beneath it, serif H2, H3 as a small capital label | A centred serif italic title, H2 in centred spaced serif capitals, a centred italic H3, no rules |
| Details | Tight paragraph gaps, understated quotations | Compact tables at the left, compact callouts | A centred serif opening paragraph, a short centred `---` break, a narrower column, understated quotations, callouts with no box | Serif body text a little larger, in a narrow column, a centred opening paragraph, larger italic quotations, more room around images, images may be wider than the text |

### Everyday

The default style, used by every note that names no other, unless the vault has another default. The title and headings are bold and modest, in the same font as the text, with tighter lines and paragraph gaps and nothing ruled or shaded, so a shopping list or a page of reminders stays a list.

![A short note of weekend jobs: a bold title, a task list, and two small bold headings with a bulleted list and a line of text](../media/guide/everyday-reading-light.jpg)
*Everyday, Reading View, light.*

### Technical

Dense and easy to scan. A rule above each second-level heading marks where every section starts, so sections are easy to find when you scroll a long runbook. The title is compact and unruled, third-level headings are plain bold, and tables sit at the left with the text.

![A runbook: a compact title and first-level heading with no rule, a second-level heading with a dark rule above it, a numbered list and a code block](../media/guide/technical-reading-light.jpg)
*Technical, Reading View, light.*

### Editorial

Calm and made for reading, like a journal. The title and a first-level heading at the top of the note are centred in a serif, each with a short rule beneath it. Second-level headings are serif too; third-level headings are small capital labels in the text font. The text itself stays in the text font, in a narrower column (about 68 characters, at most 680px), with more space between lines and before headings. A `---` break is a short centred rule, not a line across the page.

The note's opening paragraph is set as a standfirst: centred, in the serif, a little larger and muted. It is the first thing in the note when that is a plain paragraph, or the paragraph straight after a first-level heading that opens the note. If the note starts with anything else (a list, a heading other than a first-level one, an image, a callout, a quotation, a table or code), there is no standfirst. Properties do not count. Write the standfirst as one paragraph without line breaks inside it; see [Known limits](limits.md#reading-view-and-live-preview).

![An essay: a centred serif title and first-level heading, each with a short rule, a centred opening paragraph, a serif second-level heading and a small capital third-level heading](../media/guide/editorial-reading-light.jpg)
*Editorial, Reading View, light.*

### Portfolio

Like the text pages of a photobook. The title, and every first-level heading, is centred in serif italics; second-level headings are centred in spaced serif capitals at about the size of the text, and third-level headings are centred in serif italics. No heading carries a rule, so the pictures lead the page. The text is in the serif too, a little larger (17px at Obsidian's default font size), in a narrow column (at most 580px), while photographs, Patchwork galleries and wide tables may run wider, centred on the text.

The opening paragraph is centred and a little larger, by the same rules as Editorial's standfirst: the first thing in the note when that is a plain paragraph, or the paragraph straight after a first-level heading that opens the note. It keeps the serif and the colour of the text.

Properties, tables, callouts and Bases views stay in the text font, because they are information rather than prose; code stays monospaced. Captions under raw HTML figures follow the text, so they are in the serif. A text font set in Obsidian's Appearance settings replaces the serif and the text font alike.

![A travel journal: a centred serif italic title, a centred opening paragraph, spaced capital and italic headings in serif text, and a photograph wider than the text](../media/guide/portfolio-reading-light.jpg)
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

- A note without a note style class has the vault's default note style: Everyday, unless you [choose another](#a-default-for-the-whole-vault).
- Class names are case-sensitive: `composure-technical`, not `Composure-Technical`.
- Other classes in `cssclasses` are left alone.
- If a note lists more than one note style class, Portfolio wins over Technical, and Technical over Editorial. `composure-everyday` gives way to all three.

### A default for the whole vault

If most of your notes are of one kind, make its style the default: **Default note style**, first in the [settings](settings.md#essentials), set through the companion plugin. A vault of runbooks can be Technical throughout, with no class in any note.

- Every note without a note style class then looks exactly as if it had that style's class, its width included. Nothing is written to your notes.
- A note's own class always wins. To keep one note Everyday, give it `composure-everyday`.
- The default is a setting of your vault, not of the note. Opened in another vault, a note without a class has that vault's default; give a note its class if its look has to travel with it.

## Each note keeps its own style

Note styles belong to notes, not to the vault, so two notes open side by side each keep their own look.

![Two notes side by side: a Technical runbook on the left and a Portfolio travel journal on the right](../media/guide/split-technical-portfolio.jpg)
*Technical (left) and Portfolio (right) in a split, Reading View, light.*

An embedded note (`![[Note]]`) takes the note style of the note that embeds it, so one page keeps one rhythm: a Technical note embedded in an Everyday note is shown as Everyday, and an Everyday note embedded in a Technical note is shown as Technical. A hover preview shows the linked note in its own style.

## Width

Width is a separate choice, made the same way: add one width class to `cssclasses`. It combines with any note style.

| Class | Width |
|---|---|
| `composure-standard` | About 72 characters, at most 760px, centred; in Editorial about 68 characters, at most 680px; in Portfolio at most 580px. The default for Everyday, Editorial and Portfolio |
| `composure-wide` | A wider centred column, at most 1050px. The default for Technical |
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

- A note without a width class uses its note style's default width: Wider for Technical, so code, tables and diagrams have room, and Standard for Everyday, Editorial and Portfolio. Editorial's Standard is its own narrower essay column, and Portfolio's narrower still, the text column of a photobook. There is no setting to change a note style's width: give the note a width class instead.
- If a note lists several width classes, Full wins over Wider, and Wider over Standard.
- Embedded notes follow the note that embeds them.
- Width classes apply while Obsidian's **Readable line length** setting is on. With it off, every note fills the pane in every note style, as it does without Composure.
- In Portfolio, images may be wider than the text at any of these widths. See [Images](images.md).

Next: [Writing](writing.md)
