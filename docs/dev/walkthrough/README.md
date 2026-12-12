# Composure: what we built

A walk-through of the theme as it stood on 12 December 2026, when the first 16 pull requests (COM-1 to COM-12 and COM-14 to COM-17) were merged. It was first given as a 48-slide deck; this is the same content as one document: each slide's heading, points, tables, pictures and speaker notes, in order.

It is a dated snapshot for reference, source material for the README and the user guide. It is not kept up to date: where it and `docs/dev/decisions.md` disagree, the decision log wins. Visual defaults described here were proposed, not approved, at the time.

Every picture is a screenshot of Obsidian 1.15.1 on macOS from the test vault, taken while the tickets were built. The deck's own source is in [`deck/`](deck/).

## Contents

- [01 · Foundations](#01--foundations)
- [02 · Three presentations](#02--three-presentations)
- [03 · Markdown content](#03--markdown-content)
- [04 · Images](#04--images)
- [05 · Around the note](#05--around-the-note)
- [06 · Options on top](#06--options-on-top)
- [07 · Evidence and open questions](#07--evidence-and-open-questions)

## Cover

What we built, one layer at a time: type, presentations, content, images, the app around the note, and the options on top.

Every picture is a screenshot of Obsidian 1.15.1 on macOS, taken while the tickets were built. 12 December 2026.

![Composure in Obsidian: the Portfolio travel journal fixture, with its title, properties, a heading and a full-width photograph of a palace roof](../../media/walkthrough/cover.jpg)

> **Speaker notes:** Composure is a CSS-only Obsidian theme. One theme, three presentations picked per note with the native cssclasses property. This deck walks the build from the bottom up, using only screenshots taken in real Obsidian during the tickets (COM-1 to COM-17).

### Seven layers, from the type up

*How this walk-through is built*

- **01 Foundations**: Typeface, heading scale, palette, and Reading View vs Live Preview.
- **02 Three presentations**: Technical, Editorial, Portfolio: what changes and how a note picks one.
- **03 Markdown content**: Links, quotes, lists, tables, code, callouts, properties, embeds.
- **04 Images**: Spacing, the Portfolio canvas, rows, hero images, captions, Patchwork.
- **05 Around the note**: App chrome, focus, narrow panes and phones, PDF export.
- **06 Options**: Style Settings controls and the companion plugin prototype.
- **07 Evidence**: How it was tested, the four defects fixed, known limits.
- **→ Your decisions**: Defaults still marked “proposed” and what could come next.

> **Speaker notes:** Each layer builds on the one before: the presentations are token sets on top of the foundations, content styles read those tokens, and so on. The last section lists what is still waiting on the owner.

### One theme, three presentations, chosen per note

*The premise*

A note picks its look with one class in Obsidian’s own **cssclasses** property. Nothing else is needed.

```yaml
---
cssclasses:
  - composure-technical
---
```

No class means Editorial (or the vault default from Style Settings). The class only changes how the note looks, never its content.

- **CSS only.** No JavaScript, network requests or data writes; one **theme.css** built from partials in **src/**.
- **Native first.** Composure sets Obsidian’s own variables wherever one exists, so plugins and settings keep working.
- **Conflicts are settled.** Several Composure classes: Portfolio wins over Technical, Technical over Editorial.
- **Works alone.** Style Settings and the companion plugin are optional extras on top.

> **Speaker notes:** The persistence contract came from the spec: native cssclasses, three class names, Editorial when none. Unrelated classes are left alone and names are case-sensitive.

## 01 · Foundations

The typeface, the heading scale, the palette, and keeping Reading View and Live Preview in step. Everything later is built on these tokens.

> **Speaker notes:** COM-2 (palette, font, headings) with later refinements from COM-4 and COM-7.

### Public Sans is the voice of every note

*Foundations · typeface*

- **Embedded, offline.** A Latin subset of Public Sans (SIL OFL), two variable files of about 29 and 32 KB, inlined in **theme.css**.
- **Renamed** “Composure Public Sans”, so it never clashes with a copy installed on the computer.
- **Your font still wins.** A text font chosen in Settings → Appearance overrides it.
- **Interface stays native.** Public Sans was tried for sidebars and settings; the system font was crisper at 12–13 px.

![The Headings fixture in Reading View, light: a page title, then headings at six levels with a paragraph under each, all in Public Sans](../../media/walkthrough/type-scale.jpg)
*Headings fixture, Reading View, light, Editorial (COM-2).*

> **Speaker notes:** Owner decision: embed Public Sans. Inter is offered in Style Settings because Obsidian already ships it as a web font. Interface font decision (system font) is proposed.

### Six levels in em of your font size

*Foundations · heading scale*

| Level | Size | At 16 px | Weight | Character |
|---|---|---|---|---|
| H1 and inline title | 2.5 em | 40 px | 720 | Page title; H1 gets the presentation’s rule, the inline title never does |
| H2 | 2 em | 32 px | 700 | Section; plain in Editorial, shaded band in Technical |
| H3 | 1.625 em | 26 px | 680 | Subsection with a thin rule below |
| H4 | 1.3125 em | 21 px | 700 | Plain, bold |
| H5 | 1.0625 em | 17 px | 650 | Small capitals with 0.06 em tracking |
| H6 | 1 em | 16 px | 700 | Bold italic at body size |

Obsidian’s Font size slider scales the whole hierarchy. On narrow panes the big titles shrink with the pane, not the window: H1 40 → 30 px, H2 32 → 26 px, H3 26 → 22 px.

> **Speaker notes:** The scale is proposed. H5 small capitals are synthesised by the browser because Public Sans has no small-caps feature.

### The hierarchy holds without colour

*Foundations · hierarchy*

![Headings H1 to H3 in Reading View, light mode](../../media/walkthrough/type-read.jpg)
*Light*

![The same headings in Reading View, dark mode](../../media/walkthrough/type-dark.jpg)
*Dark*

![The same headings converted to greyscale](../../media/walkthrough/type-grey.jpg)
*Greyscale*

Headings are told apart by size, weight, rules and space, never by coloured text, so they read the same in dark mode and in a greyscale screenshot.

> **Speaker notes:** Greyscale screenshots were part of the COM-2 and COM-10 checks: the spec asks that hierarchy survive a greyscale print or screenshot.

### Blue-grey ink on soft paper, in both modes

*Foundations · palette*

| Role | Light | Dark |
|---|---|---|
| Paper | `#F5F6F7` | `#20252A` |
| Ink | `#293C4D` | `#DCE3EA` |
| Muted ink | `#526372` | `#AAB8C4` |
| Link | `#0068C0` | `#82B6E8` |
| Section fill | `#E4E9ED` | `#333D46` |
| Quote fill | `#EDF0F2` | `#293138` |
| Rule | `#CDD5DB` | `#4E606E` |
| Inline code | `#C7254E` | `#E8A1B2` |

**One deviation:** the spec’s light link #006FCC fell below 4.5:1 on the shaded fills (4.14:1), so it is #0068C0 (5.19:1 on paper). A contrast test in **npm test** checks every text colour on every surface.

> **Speaker notes:** Section fill is used for the Technical H2 band and table headers; quote fill for quotes and code. Your accent colour from Appearance still tints the interface; links in notes use the link colour.

### Reading View and Live Preview, kept in step

*Foundations · two views*

- **Same tokens, two adapters.** Every style is written for both views and set on the element that carries the note’s classes.
- **Same numbers.** Line height, text width, rules and heading sizes measure the same in both.
- **One difference remains.** In Live Preview the gap between paragraphs is the blank line you typed; changing it was not safe for the caret.

![Headings fixture in Reading View](../../media/walkthrough/type-read.jpg)
*Reading View*

![The same note in Live Preview, with the ## marker of the H2 showing where the caret is](../../media/walkthrough/type-live.jpg)
*Live Preview (caret in the H2)*

> **Speaker notes:** COM-4 fixed a parity bug: the text width resolved per line in Live Preview, so code lines were about 100px narrower. A registered property now computes it once per note. COM-14 later fixed the first heading sitting lower in Live Preview.

## 02 · Three presentations

Each presentation is a complete set of tokens: text width, line height, spacing and heading treatments. The same note can wear any of them.

> **Speaker notes:** COM-3. The presets are zero-specificity rules on the note wrapper, so later blocks win in a conflict and an explicit class always beats the vault default.

### What actually differs

*Three presentations · side by side*

|  | Technical | Editorial (default) | Portfolio |
|---|---|---|---|
| For | Runbooks, specs, reference | Essays, journals, general notes | Travel and photo journals |
| Text width | 850 px (about 87 characters) | min(78ch, 800 px), about 764 px | Same as Editorial; images up to 1100 px |
| Line height | 1.5 | 1.65 | 1.7 |
| Paragraph gap | 0.65 em | 0.9 em | 1 em |
| Space above headings | 1.4 × heading size | 1.7 × | 2 × |
| H1 · H2 · H3 | 3 px ink rule · shaded band · rule | Thin rule · plain · faint rule | Plain headings throughout |
| Details | Square bullets, denser tables and callouts | Round bullets, calm quotes | Larger italic quotes, airy image spacing |

> **Speaker notes:** All values from src/35-presets.css. The widths are the spec’s literal numbers and give more characters per line than its 75–85 preference: one of the open decisions at the end.

### Technical: dense, ruled, easy to scan

*Three presentations · Technical*

- **3 px ink rule** under the H1 marks the document’s start.
- **Shaded band** behind every H2, so sections stand out when scrolling a long runbook. The band wraps with the heading and never passes the text width.
- **Wider measure, tighter rhythm** for steps, tables and code.
- Square bullets, compact table cells and callouts.

![Technical runbook fixture in Reading View: title, properties, an H1 with a heavy rule, H2s on grey bands, a numbered list, a code block, a quote and a table](../../media/walkthrough/tech.jpg)
*Technical runbook, Reading View, light.*

> **Speaker notes:** In Live Preview the H2 band is a background image that leaves out the space above the heading, because padding is the only safe way to space CodeMirror lines. Caret, selection and folding were checked.

### Editorial: the calm default

*Three presentations · Editorial*

- **Thin rule under the H1,** plain H2, a faint rule under H3: structure without weight.
- **Looser rhythm:** line height 1.65, more space before headings.
- **Understated quotes** with a light rule, round bullets.
- Used by every note without a Composure class, unless the vault default says otherwise.

![Editorial essay fixture in Reading View: title, tags, an H1 with a thin rule, plain H2s, paragraphs and a quote](../../media/walkthrough/edit.jpg)
*Editorial essay, Reading View, light.*

> **Speaker notes:** Editorial is declared on body as the inherited default and again on the note wrapper for an explicit class, so composure-editorial re-asserts Editorial even under a different vault default.

### Portfolio: prose at a reading width, photographs wider

*Three presentations · Portfolio*

- **Two widths.** Text, lists and callouts stay at the Editorial measure; a paragraph holding only an image may use a canvas up to 1100 px, centred on the text.
- **Airiest rhythm:** line height 1.7, twice the heading size above each heading.
- **Plain headings,** no rules, so the photographs carry the page.
- Italic standfirsts and quotes at 1.125 ×.

![Portfolio travel journal in Reading View: title, properties, plain headings and a photograph of a desert oasis wider than the text column](../../media/walkthrough/port.jpg)
*Portfolio travel journal, Reading View, light.*

> **Speaker notes:** The canvas is a token (--composure-canvas), so a vault-wide Portfolio default needed no extra selectors. Images never get wider than the pane, and smaller images are centred, not enlarged.

### Each note keeps its own presentation

*Three presentations · per note*

- **Side by side.** Two panes, two presentations, no leaking between them.
- **Embeds follow the host.** An embedded note takes the presentation of the note around it, so one page keeps one rhythm. Hover previews show the linked note’s own.
- **Readable line length off** means no width limits in any presentation, as natively.

![Two panes: Technical runbook on the left with banded H2s, Portfolio travel journal on the right with plain headings and photographs](../../media/walkthrough/split.jpg)
*Technical and Portfolio in a split, Reading View.*

![A Technical note embedding a Portfolio note and an unclassed note; both embeds show Technical heading bands](../../media/walkthrough/embeds-presets.jpg)
*Embeds take the host’s look (Technical host).*

> **Speaker notes:** Embed behaviour is proposed: without it, an embed with a class would look different from one without, which felt inconsistent.

### The same three in dark mode

*Three presentations · dark mode*

![Technical runbook in dark mode, Reading View](../../media/walkthrough/tech-dark.jpg)
*Technical*

![Editorial essay in dark mode, Reading View](../../media/walkthrough/edit-dark.jpg)
*Editorial*

![Portfolio travel journal in dark mode, Reading View, with the oasis photograph](../../media/walkthrough/port-dark.jpg)
*Portfolio*

> **Speaker notes:** Dark mode swaps the palette tokens only; structure and spacing are identical. Every text colour is contrast-tested on every dark surface too.

## 03 · Markdown content

Style decisions for everything a note can hold: text and links, quotes, lists, tables, code, callouts, properties and embeds.

> **Speaker notes:** COM-4 (elements) and COM-5 (callouts, properties, embeds). Most styles are set through Obsidian’s own variables at the note wrapper, so each presentation can tune them.

### Links differ by more than colour

*Content · text and links*

![A paragraph in Reading View with bold, italic, highlighted, struck-through and inline-code text, a keyboard shortcut, internal, unresolved and external links, a bare URL, footnote markers and tags](../../media/walkthrough/text-links.jpg)

- **Internal**: Solid underline at 55% of the link colour; full and 2 px on hover.
- **Unresolved**: Dotted underline at full colour. Obsidian’s default fades it below AA contrast.
- **External**: Solid underline plus Obsidian’s arrow icon. Tags are a 1 px outline, link colour on hover.

> **Speaker notes:** Inline code uses its own ink (#C7254E light). Highlights stay native. Links and tags get a 2 px outline on keyboard focus in Reading View.

### One quote style, three voices

*Content · quotes*

![Technical quotes: grey fill with a darker rule, nested quotes](../../media/walkthrough/q-tech.jpg)
**Technical:** rule in the muted ink, 12 × 16 px padding.

![Editorial quotes: grey fill with a light rule](../../media/walkthrough/q-edit.jpg)
**Editorial:** lighter rule, 14 × 16 px.

![Portfolio quotes: italic and larger text on the grey fill](../../media/walkthrough/q-port.jpg)
**Portfolio:** italic at 1.125 ×, 16 × 20 px.

All quotes share a 4 px square rule and the quote fill. Nested quotes keep their own rule and drop the vertical padding, so you can still see who is speaking.

> **Speaker notes:** Proposed per-preset character. Quotes, code and the callout surfaces all come from the same small palette so the page doesn’t gain new colours.

### Square bullets for procedures, round for prose

*Content · lists and tasks*

- **Technical** uses square bullets: they read as checklist items in a runbook.
- **Editorial and Portfolio** keep round bullets.
- **Tasks** keep Obsidian’s checkbox; done items are struck through in the muted ink.
- **Live Preview geometry stays native:** Obsidian computes the hanging indent from the marker, so changing it isn’t safe.

![Technical lists: square bullets at three levels, numbered lists and tasks](../../media/walkthrough/l-tech.jpg)
*Technical*

![Editorial lists: round bullets at three levels, numbered lists and tasks](../../media/walkthrough/l-edit.jpg)
*Editorial*

> **Speaker notes:** COM-16 made Technical PDFs print square bullets too: the export uses the browser’s own markers, so a per-preset print token now sets them.

### Shaded header, horizontal rules, natural width

*Content · tables*

- **No vertical borders** and no border above the header: the shading is its edge, a stronger rule sits under it.
- **Density follows the presentation:** Technical cells 6 × 8 px at 15 px text; Editorial 10 × 12 px at 16 px.
- **Natural width.** Columns wrap until they can’t, then the table scrolls inside itself.
- **Portfolio** lets a table widen up to 1100 px, only when its content needs it.

![Technical tables: compact rows, shaded header, horizontal rules only](../../media/walkthrough/t-tech.jpg)
*Technical*

![Editorial tables: roomier rows with the same header and rules](../../media/walkthrough/t-edit.jpg)
*Editorial*

> **Speaker notes:** Forcing tables to max-content width kept very wide tables tidy but made ordinary prose tables scroll instead of wrap, so it was rejected.

### Code on the quote fill, in six quiet hues

*Content · code*

- **Surface** is the quote fill, square corners everywhere.
- **Syntax colours** are six restrained Composure hues plus the muted ink for comments and punctuation; each is at least 4.5:1 (lowest 5.40:1 light, 6.53:1 dark).
- **Long lines** scroll inside the block in Reading View but wrap in Live Preview, where scrolling would move the whole editor.
- **Copy button** stays reachable by keyboard.

![Code blocks in TypeScript, Python, shell, YAML and JSON in Technical, light](../../media/walkthrough/code-light.jpg)
*Technical, light*

![The same code blocks in Editorial, dark](../../media/walkthrough/code-dark.jpg)
*Editorial, dark*

> **Speaker notes:** The wrap in Live Preview is a recorded deviation from the spec. Obsidian’s copy button has no accessible name; CSS can’t add one (an upstream issue).

### One family of callouts, toned to the palette

*Content · callouts*

- **Square,** with a start rule, icon and title in the callout’s colour.
- **Tinted surface:** that colour mixed into the paper at 8% (light) or 10% (dark).
- **Seven hues** replace Obsidian’s saturated defaults; each title passes AA on its own tint.
- Note, info and todo share blue; failure, danger and bug share red, as in Obsidian.

![Properties block, then callouts of type note, abstract, info, todo, tip, success and question in light mode](../../media/walkthrough/callouts.jpg)
*Editorial, light*

![Callouts of every type in dark mode](../../media/walkthrough/callouts-dark.jpg)
*Dark*

> **Speaker notes:** Style Settings has a monochrome option that sets all seven hues to the muted ink. Proposed tones; the owner should judge them from these screenshots.

### Tighter in Technical, roomier in Portfolio

*Content · callouts per presentation*

- **Technical:** 4 px rule, 10 × 14 px padding, bold title a size smaller.
- **Editorial:** 3 px rule, 14 × 18 px.
- **Portfolio:** 3 px rule, 18 × 22 px, a lighter title.
- **While editing** in Live Preview a callout becomes quoted source lines; they keep the quote style, which makes the change of state clear.

![Technical callouts: compact](../../media/walkthrough/callouts-tech.jpg)
*Technical*

![Portfolio callouts: more padding](../../media/walkthrough/callouts-port.jpg)
*Portfolio*

> **Speaker notes:** Tinting the editing lines per callout type isn’t possible: Obsidian marks only some of those lines and none carries the type.

### Properties read as a colophon

*Content · properties*

- **Small spaced capitals** “PROPERTIES” label in the muted ink.
- **Labels 13 px, values 14 px** in the text font, faint icons, compact rows.
- **A hairline** closes the block exactly at the text width, so the note starts cleanly below it.
- **Nothing hidden:** editing, Add property and folding work as natively.

![A note with fourteen properties of every type: text, number, checkbox, date, date and time, list, tags, aliases, cssclasses, links and a URL, closed by a hairline](../../media/walkthrough/props.jpg)
*Every property type, Reading View, light.*

> **Speaker notes:** On phones Obsidian puts properties on a rounded card; Composure keeps the card and squares it to 4 px. The label column narrows on small panes so “cssclasses” stays whole.

### Embeds get a quiet rule; diagrams use the palette

*Content · embeds and rich content*

- **Embedded notes** get a 2 px grey start rule, no fill, a small muted title. Distinct from quotes (fill) and callouts (colour).
- **Content keeps the host’s presentation,** so an embedded H2 looks like the host’s H2.
- **Mermaid** maps onto ink, rules and fills with square corners; math inherits the ink.
- **Search highlights** stay native.

![Whole-note, heading and block embeds, each with a thin grey rule on the left](../../media/walkthrough/embeds.jpg)
*Note, heading and block embeds*

![A Mermaid flowchart and sequence diagram drawn in the theme's greys, then raw HTML elements](../../media/walkthrough/mermaid.jpg)
*Mermaid and raw HTML*

> **Speaker notes:** Embeds keep 28 px of end padding so text never runs under the open-link button.

## 04 · Images

Photographs shown whole and unretouched, with spacing that follows the presentation, a wider canvas in Portfolio, and hero images only when you ask for one.

> **Speaker notes:** COM-6, with the hero width settled in COM-15. All photographs are the owner’s own, from the Patchwork test vault, with location data stripped.

### Whole, square, never taller than the screen

*Images · ground rules*

- **Never cropped, filtered or shadowed;** square corners; aspect ratio kept.
- **At most 80% of the window height** unless you set a size, so a portrait fits with the line above or below still in view.
- **Sizes you write are kept** exactly (**|300**, **|200x100**), as natively.
- **Space around an image** follows the presentation: 1.25 em Technical, 2 em Editorial, 3.5 em Portfolio.
- **Alignment:** start of the line in Technical, like code and tables; centred elsewhere.

![Images technical fixture: a landscape photograph at the text width under a banded H2](../../media/walkthrough/img-tech.jpg)
*Technical: compact space, start-aligned.*

![A portrait photograph of a canal in Portfolio, centred, limited in height](../../media/walkthrough/img-portrait.jpg)
*Portfolio: a portrait held to the screen height.*

> **Speaker notes:** Only a paragraph holding just images is laid out this way. Images among text, sized images, audio, video, PDFs and Patchwork pictures are left as Obsidian and Patchwork draw them.

### In Portfolio, photographs step out of the text column

*Images · the Portfolio canvas*

- **Up to 1100 px,** centred on the text column and never wider than the pane.
- **Text stays put.** Paragraphs, lists and callouts keep the reading width.
- **Smaller photographs** keep their own size, centred; they are never enlarged.
- **Same in Live Preview:** the line keeps the text width (caret and selection stay in the column) and only the image breaks out.

![Portfolio travel journal: two photographs stacked, lanterns over chrysanthemums and a pagoda among trees, both wider than the text above them](../../media/walkthrough/img-stacked.jpg)
*Two images on consecutive lines stack, 12 px apart.*

> **Speaker notes:** The breakout uses container queries on the note: a paragraph holding only images may use min(canvas, 100cqi).

### New line to stack, same line to sit side by side

*Images · stacks and rows*

```
![[palace.jpg]]
![[gate.jpg]]

![[palace.jpg]] ![[turtle.jpg]]
```

- **Consecutive lines** stack, a gutter apart (6 / 8 / 12 px).
- **One line** makes a row: top-aligned, each image shrinking by the same factor until the row fits.
- **No invented galleries.** Equal-height rows that crop are Patchwork’s job, not the theme’s.

![Two photographs side by side, a palace hall and a bronze turtle statue, followed by a Practical notes table](../../media/walkthrough/img-row.jpg)
*A row of two, then a Portfolio table.*

> **Speaker notes:** Images of the same natural size come out the same height; different sizes give a ragged bottom edge. Proposed.

### A hero runs edge to edge, only when asked

*Images · hero*

```
![[palace.jpg|hero]]
```

- **Opt-in, any presentation.** The word **hero** after the pipe lets one image fill the pane into its margins.
- **Never enlarged** past its natural width (fixed in COM-15): Reading View used to blow a 1600 px photo up to 2525 px while Live Preview didn’t.
- **Trade-off:** it uses the alt text, so a screen reader hears “hero”.

![Before the fix at a 2540 px window: Reading View on the left with the hero enlarged to the pane, Live Preview on the right at natural size](../../media/walkthrough/hero-before.jpg)
*Before: 2540 px window, Reading View (left) enlarged, Live Preview not.*

![After the fix: both views show the hero at its natural 1600 px width, centred](../../media/walkthrough/hero-after.jpg)
*After: both views 1600 × 533, centred.*

> **Speaker notes:** A class-based opt-in was rejected because it can’t pick one image. Export heroes wide (say 2400 px) if full bleed on big screens matters.

### Captions only from real caption markup

*Images · captions and Patchwork*

- **Alt text is never shown.** A caption comes from an HTML **figure** with **figcaption**: small, muted, no wider than the text.
- **Patchwork stays Patchwork.** Composure styles nothing inside its galleries and collages; measured identical to the default theme.
- **In Portfolio** galleries and collages get the wide canvas and Patchwork lays them out again at that width.

![A figure with a caption under a photograph of an oasis, then a hero image heading](../../media/walkthrough/img-figure.jpg)
*A figure caption*

![A Patchwork gallery of five photographs in two justified rows with small captions](../../media/walkthrough/pw-gallery.jpg)
*Patchwork gallery, Portfolio*

> **Speaker notes:** Two theme rules touch Patchwork: no callout title gap on a collage, and square corners on Patchwork’s single pictures that use Obsidian’s radius.

## 05 · Around the note

The app frame, menus and focus rings; narrow panes and phones; and what a note looks like as a PDF.

> **Speaker notes:** COM-7 (chrome and mobile) and COM-8 (print and PDF).

### The frame recedes; the note is the paper

*Around the note · app chrome*

- **Variables only.** The chrome is restyled by setting Obsidian’s own variables, plus a handful of focus and border rules.
- **Blue-grey ramp.** Obsidian’s neutral greys are rebuilt from the palette; sidebars and tab bar in the chrome colour, the note on paper.
- **Small corners** (2–6 px), one soft shadow on menus and modals.
- **Native layout:** nothing moved, plugins’ own interfaces left alone.

![Obsidian in light mode with the command palette open over the Technical runbook, file explorer and outline sidebars](../../media/walkthrough/chrome-light.jpg)
*Command palette, light*

![The same view in dark mode](../../media/walkthrough/chrome-dark.jpg)
*Dark*

> **Speaker notes:** Chrome colours #EDF0F2 light and #1B2024 dark. Toggles, slider thumbs and phone pill buttons keep their rounded shapes as recognisable native controls.

### Visible focus in a fixed, tested colour

*Around the note · menus, dialogs, focus*

- **Focus rings** use the link blue, at least 3:1 on every surface. Obsidian’s default is a light grey under 2:1.
- **Added where missing:** the Properties heading and the Reading View itself had Tab stops without a ring.
- **Controls outlined at 3:1;** your accent colour still tints selection, toggles and buttons.
- **Text selection** is the accent at 20% (light) or 25% (dark).

![Export to PDF dialog over the runbook](../../media/walkthrough/chrome-modal.jpg)
*Export dialog*

![Reading View with a blue focus ring around the whole note after tabbing into it](../../media/walkthrough/chrome-focus.jpg)
*Focus ring on the note*

> **Speaker notes:** The focus colour deliberately doesn’t follow the accent, because a user accent may be pale.

### Sizes follow the pane, not the window

*Around the note · narrow panes and phones*

- **Titles scale with the note’s column** (container units), so a narrow split behaves like a phone.
- **Side padding** is 6% of the pane, 16–32 px.
- **Portfolio image space** eases from 3.5 em to 2 em; the properties label column narrows so keys stay whole.
- **Nothing scrolls sideways** at 321 px panes; tables and code scroll inside themselves.
- Checked in mobile emulation at 390 px; no real device yet.

![Phone-width Technical sample in light mode](../../media/walkthrough/phone-tech.jpg)
*Technical*

![Phone-width Portfolio travel journal with a portrait canal photograph](../../media/walkthrough/phone-port.jpg)
*Portfolio*

![Phone-width Editorial sample in dark mode](../../media/walkthrough/phone-edit-dark.jpg)
*Editorial, dark*

> **Speaker notes:** COM-17 later gave the Live Preview code language label its own room on panes of 600 px or less, where it used to cover the first code line.

### A clean, light document, whatever the screen mode

*Around the note · PDF export*

- **White paper, the palette’s ink;** pale fills kept because they carry structure. Dark-mode exports are identical.
- **Presentations apply;** the page is the text width.
- **Nothing clipped:** code wraps, wide tables fit the page, images stay under a page tall.
- **Sensible breaks:** headings stay with their text; copy buttons and fold arrows are left out.

![PDF page: Technical elements with banded headings, quotes and lists](../../media/walkthrough/pdf-tech.jpg)
*Technical*

![PDF page: Editorial sample exported from dark mode, printed light](../../media/walkthrough/pdf-edit.jpg)
*Editorial, from dark*

![PDF page: Portfolio travel journal with a photograph and italic standfirst](../../media/walkthrough/pdf-port.jpg)
*Portfolio*

> **Speaker notes:** Uses Obsidian’s own Export to PDF; page size and margins stay with its options. Properties aren’t part of Obsidian’s export; URLs are not appended after links.

## 06 · Options on top

Vault-wide choices through the Style Settings plugin, and a companion plugin prototype for picking a note’s presentation without typing class names. Both are optional.

> **Speaker notes:** COM-9 (Style Settings), COM-11 and COM-12 (companion plugin). With neither installed, notes look exactly the same.

### Nine optional controls, untouched means unchanged

*Options · Style Settings*

- **Default presentation** for notes without a class: Editorial, Technical or Portfolio.
- **Font:** Public Sans, Inter (the copy Obsidian ships) or the system font.
- **Line spacing and text width** are relative (−0.1 to +0.2; 90% to 130%), so the three presentations stay distinct.
- **Link colour,** light and dark.
- **H1, H2, H3 treatment:** plain, rule below, shaded band or left border.
- **Monochrome callouts.**

A class on a note always wins over the default. Obsidian’s own Font size and text font come first, so there’s no separate size setting.

![Style Settings panel with the Composure section open: Presentation, Text font, line spacing, text width and link colour controls](../../media/walkthrough/ss-panel.jpg)
*The Composure section in Style Settings, light.*

> **Speaker notes:** An untouched install was verified identical by a computed-style dump of five fixtures in both views and modes. Setting ids become a public interface at 1.0.

### Heading treatments, monochrome callouts, a vault default

*Options · what the settings do*

![Technical sample with left-border heading treatment on H1 to H3, Reading View on the left, Live Preview on the right](../../media/walkthrough/ss-leftborder.jpg)
*Left border on H1–H3, both views.*

![Callouts in monochrome: every type in the muted grey, told apart by icon and title](../../media/walkthrough/ss-mono.jpg)
*Monochrome callouts.*

![An unclassed note under a Technical vault default, beside an explicit Editorial note](../../media/walkthrough/ss-default.jpg)
*Technical default (left) vs explicit Editorial.*

A heading treatment replaces that level’s whole look in every presentation (a plain H2 removes Technical’s band too). Caret, clicks, CodeMirror’s height map and folding were re-checked for the left border.

> **Speaker notes:** Caps was left out as a treatment: it would combine with rules rather than replace one, and H5 already uses small capitals.

### Pick a presentation from the note’s header

*Options · companion plugin (prototype)*

- **A Presentation button** in each note’s header opens a native menu: Use default (names the default), Technical, Editorial, Portfolio. The current choice is ticked.
- **Same choices** in the file menu and as five commands (useful on phones). No default hotkeys.
- **Writes only the Composure class** of that note’s cssclasses, through Obsidian’s front matter API.
- **Separate subproject** in **plugin/**, versioned on its own; the theme never depends on it.

![Header menu open on a demo note with Use default (Editorial) ticked](../../media/walkthrough/pl-menu.jpg)
*Before: menu open, Use default (Editorial) ticked.*

![The same note after choosing Technical: H1 rule and banded H2 appear, with a notice](../../media/walkthrough/pl-after.jpg)
*After choosing Technical, with a short notice.*

> **Speaker notes:** Provisional id composure-presets, minimum Obsidian 1.4.4 (when the front matter API arrived); only 1.15.1 is tested.

### It never writes on its own, and never guesses

*Options · companion plugin safety*

- **Captures the note** when the menu opens: switching tabs before choosing still changes the right note. A rename is followed; a delete is refused.
- **No-op means no write.** Obsidian rewrites a file even when nothing changes, so the plugin cancels the write instead.
- **Refuses what it can’t read** (a number, a map, broken YAML) with a notice ending “The note was not changed.”
- **Conflicts shown, repaired only when you choose.**
- 119 unit tests; nothing written at startup or on opening a note (82 notes’ file times unchanged).

![Menu on a note with two Composure classes, showing a line saying Portfolio is in effect](../../media/walkthrough/pl-conflict.jpg)
*Conflict shown in the menu.*

![A notice refusing to change a note whose cssclasses value is a number](../../media/walkthrough/pl-refusal.jpg)
*Refusal notice for an unsupported value.*

> **Speaker notes:** The first write to a note lets Obsidian’s serializer tidy its YAML (comments dropped, quotes removed, flow lists become block lists). The plugin README discloses it.

## 07 · Evidence and open questions

How it was tested, the four defects the test walk found and the fixes, what is still limited, and the defaults waiting on your review.

> **Speaker notes:** COM-10 acceptance walk, defect fixes COM-14 to COM-17.

### Checked in real Obsidian, not the prototype

*Evidence · how it was tested*

- **16** tickets in review, one stacked pull request each, CI green on all
- **176** theme tests: build, contrast of every text colour, presets, Style Settings
- **119** plugin tests: 101 for the decision logic, 18 for menu state
- **8** of 12 acceptance lines passed; the other 4 are partial (no real phones or other platforms)

Evidence is screenshots and measurements from Obsidian 1.15.1 on macOS, light and dark, Reading View and Live Preview, in the test vault only. Windows, Linux, iOS and Android are untested; phones only in desktop emulation.

> **Speaker notes:** The acceptance matrix and its screenshots are in docs/dev/ops/Acceptance-evidence.md. The HTML prototype was never used as evidence.

### The test walk found four defects; all are fixed

*Evidence · found and fixed*

**First heading lower in Live Preview · COM-14**

![After: the first heading sits at the same height in both views](../../media/walkthrough/fix-heading-after.jpg)
*Gap under the properties: 31 / 85 px before, 31 / 32 px after.*

**Technical PDFs printed round bullets · COM-16**

![PDF list crops: round bullets before, square after](../../media/walkthrough/fix-bullets.jpg)
*Before (left) round; after (right) square, as on screen.*

**Hero enlarged in Reading View only · COM-15**

At a 2540 px window Reading View stretched a 1600 px photo to 2525 px. Both views now keep it at 1600 px, centred (see the hero slide).

**Phone code label covered code · COM-17**

![Before and after at 390 px: the language label overlapped the first code line, now sits above it](../../media/walkthrough/fix-code-label.jpg)
*At 390 px the label now sits above the first line of code.*

> **Speaker notes:** Each fix was reproduced by measurement first, then re-measured after, with before and after screenshots attached to its ticket.

### What is still not ideal

*Evidence · known limits*

**Theme**

- **Live Preview spacing** between paragraphs and callouts follows your blank lines, so it is looser than Reading View.
- **Portfolio:** an H2 after an image sits about 29 px lower in Live Preview than in Reading View. Found during COM-15; not yet ticketed.
- **Long code lines** wrap in Live Preview (scroll in Reading View).
- **Desktop code label** can still cover a very long first code line, as in the default theme.
- **Accessibility:** Obsidian’s copy button has no accessible name; a hero image’s alt text is “hero”.

**Coverage and plugin**

- **Tested only** on macOS with Obsidian 1.15.1. Windows, Linux, iOS and Android are untested; phones were checked by emulation only.
- **PDF:** properties are not part of Obsidian’s export; URLs are not printed after links.
- **Plugin:** the first write lets Obsidian tidy the note’s YAML (comments, quotes). Sync arrival and screen readers are untested.
- **Owner’s photo fixtures** (COM-13) are still in progress in another session.

> **Speaker notes:** All are recorded in docs/dev/decisions.md or the acceptance evidence. The Portfolio H2 gap is the one new finding that has no ticket yet.

### Defaults still marked “proposed”

*Your decisions*

| Topic | Current choice | What to judge |
|---|---|---|
| Text width | Editorial about 764 px (90–95 characters a line), Technical 850 px | The spec prefers 75–85 characters; narrowing is one token |
| Headings | Scale 40 / 32 / 26 / 21 / 17 / 16 px; Technical H2 band; rules per presentation | The band and the rule weights |
| Colour | Callout tones, blue-grey chrome, focus in link blue | Whether callouts feel too muted or too strong |
| Images | Space 1.25 / 2 / 3.5 em; rows and stacks; heroes never enlarged | Portfolio airiness; hero behaviour on big screens |
| Release details | Theme minAppVersion 1.9.0; author “rztaylor”; name “Composure” | Recheck the name before submitting |
| Plugin | Id composure-presets, inside this repository | The id is permanent once listed; same repo or its own? |
| Repository | 16 stacked PRs; no branch protection on main | Merge order is PR 1 upwards |

> **Speaker notes:** Nothing here was approved by the agents on the owner’s behalf. The theme author in manifest.json was changed to the owner’s GitHub name, rztaylor, to match Patchwork.

### Where your feedback goes from here

*What could come next*

- **Tweak Tune the look**: Width, spacing, rules and colours are tokens: most changes you ask for are one-line edits, re-screenshotted in both views.
- **Verify Real devices**: An iPhone, Android, Windows and Linux pass, plus a screen-reader check of the plugin menu.
- **Release Ship it**: Settle the name and plugin id, merge the stack, then prepare the theme directory submission.
- **Extend New features**: For example a ticket for the Portfolio heading gap, Live Preview paragraph rhythm, or more Style Settings controls.

Questions, tweaks and feature ideas each become a ticket on the COM board, built on its own stacked branch with screenshots, as before.

> **Speaker notes:** These are options, not commitments. The owner’s questions from this walk-through decide the order.
