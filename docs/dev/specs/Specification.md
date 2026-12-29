# Product and visual specification

## Purpose
Create a document-first Obsidian theme inspired by Marxico's rendered Markdown (https://marxi.co/), polished technical documents, Swiss editorial typography and contemporary travel publications. The same theme must make an engineering runbook, a personal essay and a photography-rich travel journal feel professionally published. Classic hierarchy through type, weight, whitespace, rules and tonal shading rather than differently coloured heading levels. A greyscale screenshot should retain its structure. Calm, not sterile; editorial, not decorative.

## Design observations and boundaries
The supplied screenshots suggest a neutral Helvetica-like sans serif, blue-grey ink, soft white paper, strong heading proportions, square geometry, shaded quotations, readable inline code and purposeful colour. Exact original CSS and fonts have not been verified; do not claim pixel fidelity. Do not copy site CSS or third-party assets without permission. Avoid ornamental cards, excessive rounded corners, rainbow headings, heavy chrome, gratuitous shadows and intrusive animations. Photographs should supply the personality on portfolio pages.

## Shared visual system
Public Sans is the proposed default, Inter the equally valid alternative. Offer a font choice (and respect user font overrides), using local or properly licensed bundled fonts only. Everyday and Technical use one sans-serif family for headings and body (Technical's headings in Public Sans, Everyday's in the text font); monospace for code. The serif note styles approved in COM-91 (Editorial's display titles, Portfolio's headings and body text, COM-95 and COM-96) use Source Serif 4, embedded as a Latin subset like Public Sans, with a system serif as the alternative (COM-94). Public Sans feels neutral and editorial, Inter slightly more software-oriented; validate with real rendered samples. Use a 16px body baseline, relative units where possible, normal weight 400, headings 650–750, no forced letter spacing in body. Prefer 75–85 characters for prose; actual measure depends on typeface. Keep app chrome understated, compact and usable, not a complete UI redesign. Preserve native navigation, focus, selection and accessibility.

### Proposed palette (starting values, not extracted)
| Token | Light | Dark |
|---|---|---|
| Paper | #F5F6F7 | #20252A |
| Ink | #293C4D | #DCE3EA |
| Section fill | #E4E9ED | #333D46 |
| Quote fill | #EDF0F2 | #293138 |
| Decorative rule | #CDD5DB | #4E606E |
| Links | #0068C0 (specified #006FCC failed AA on fills; see decisions) | #82B6E8 |
| Inline code ink | #C7254E | #E8A1B2 |
| Muted text (proposed) | #526372 | #AAB8C4 |

Use strong ink for technical title rules, quiet borders for decorative separators. Audit WCAG AA text contrast (4.5:1 normal, 3:1 large), focus and meaningful non-text indicators (3:1); dark decorative rules may need strengthening if they convey meaning. Links underlined; preserve native accent configuration where reasonable. Colour remains functional for warnings, syntax, links, and images. No filters on user photography. Light and dark modes share the same metrics and treatments. No pure black/white requirement.

## Everyday and three per-note presentations
They share identity, not four independent themes. A note with none of the three classes is Everyday, a plain default, unless the vault sets another default note style (COM-126; `composure-everyday` keeps a note out of it) (COM-91, COM-92): a modest bold title (about 26px), H2 about 20px and H3 about 17px, all bold and in the text font, line height 1.55, paragraph gap 0.6em, section gap 1.35em, no rules or fills on any heading, the Standard width. Editorial is a chosen style, not the default. Technical: runbooks, specifications, meeting/reference notes; Editorial: essays, journals, long reads; Portfolio: travel/photo journals, galleries, visual notes. No preset may change note content, image order, semantics or automatically insert a hero. Existing images are styled in place; Patchwork can supply collages and richer layouts.

| Metric | Everyday (no class) | Technical | Editorial | Portfolio |
|---|---|---|---|---|
| Body size | 16px | 16px | 16px | 17px (1.0625 × Obsidian's font size), serif (COM-96) |
| Line height | 1.55 | 1.5 | 1.65 | 1.7 |
| Width (COM-88, COM-92, COM-95, COM-113: fixed, no setting) | Standard, ~72ch up to 760px | Wider, 1050px | Standard, Editorial's own ~68ch up to 680px | Standard, Portfolio's own ~69ch up to 580px; images, galleries and wide tables may use a 1100px canvas centred on it (COM-96) |
| Paragraph gap | .6em | .65em | .95em | 1em |
| Major section gap | 1.35em | 1.7em | 2.2em | 3em |
| H1 and title | 26px, 720, text font, no rule | 30px, 760, no rule | 36–48px with the pane, 400, serif, centred, short 2.2em rule beneath (title and opening H1 only) | 42px, 400, serif italic, centred, no rule (title and every H1) |
| H2 | 20px, 700, text font, plain | 22px, 740, 2px ink rule above | 28px, 400, serif, plain | 18px, 400, serif capitals tracked 0.14em, centred, plain |
| H3 | 17px, 700, text font, plain | 18px, 720, plain | 13px, 700, text font, capitals tracked 0.09em, plain | 19px, 400, serif italic, centred, plain |
| H4 | 16px, bold | 16px, bold | 21px, bold, serif | 17px, bold, serif |
| H5 | 17px, small caps, tracked | 17px, small caps, tracked | same | same |
| H6 | 16px, bold italic | same | same | same |
| Tables | standard, centred | compact, at the left | standard, centred | standard, centred |
| Image margins | balanced | compact | balanced | generous |
| Quotes | understated | structured | understated | editorial |
| Opening paragraph | text | text | standfirst: 20px serif, muted, centred | centred, 19px, in the body serif and ink |
| `---` break | thin rule, full width | thin rule, full width | short centred 2.2em ink rule | thin rule, full width |

H1 and inline filename title should feel like page titles. Editorial (COM-91 "Journal", COM-95) sets body text in the text font and display type in the serif: the title and an H1 that opens the note are centred with a short rule; a later H1 is centred without it. Its standfirst is the first body block when that is a plain paragraph, or the paragraph straight after an opening H1; anything else first means no standfirst, and properties do not count; embedded notes and hover previews never have one. Do not automatically suppress a Markdown H1 or duplicate content; user can toggle inline title using Obsidian. Technical's H2 rule above (COM-91, COM-93: "Ruled sections") sits between the section gap and the heading text, as wide as the text column, in both views and print, and is not repeated under a `---` break. A shaded band (a heading setting) includes modest horizontal/vertical padding, never stretches beyond pane. H3 rule thin; H4–H6 distinguish by weight, caps and italic, not just font size. H5 use font-variant-caps or fallback tracking; preserve text casing in source. H6 must remain legible. Keep headings attached to following content in print if possible. On mobile scale large titles fluidly and avoid overflow. Portfolio (COM-91 "Photobook", COM-96) sets its title, headings and body text in the serif, the title, every H1, H2 and H3 centred, in a 580px column; Properties, tables and callouts stay in the text font (they are data and interface, not prose), code in monospace. In portfolio, wide imagery and tables can use canvas width while prose stays comfortable, but respect native readable-line-length toggle and embedded/plugin layouts; wide prose behaviour is a prototype decision to validate.

## Elements
- Paragraphs and lists: consistent vertical rhythm, nested lists clearly indented, task checkboxes and completed states legible; do not add fake Markdown markers.
- Quotations: 4px left rule, subtle fill, generous padding (e.g. 12–16px); keep nested quote boundaries clear.
- Tables: left-aligned text, shaded header, horizontal dividers, minimal vertical borders, 6–8px technical vs 10–12px standard cell padding; horizontal scrolling rather than page overflow, respect explicit alignment.
- Code: subtle neutral surface, monospace, preserve whitespace and horizontal scrolling, restrained but legible syntax, accessible copy affordance; inline code lightly shaded with muted red ink as optional accent.
- Callouts: restrained square geometry; icon and title distinguish types, functional warning colour allowed, preserve collapse controls and nested content. Optional monochrome setting, not required to remove semantic colour.
- Links: underlined, internal unresolved and external distinguishable, visible focus/hover; avoid colour-only affordances.
- Images: original aspect ratio, max width 100%, square edges, no obligatory cropping; consistent gaps, caption at smaller muted size where actual caption markup exists. Do not interpret alt text as caption indiscriminately. Hero/full bleed only opt-in and scoped to note content; gallery gutters ~6–12px. Native embeds retain behaviour. Patchwork integration: test its actual classes and output before adding narrow compatibility rules, never blanket-style plugin grids.
- Properties: compact publication metadata, subdued labels; no hiding by default. Two layouts of the unfolded block (COM-97): List, one property per row (default), or Strip, the pairs flowing as one wrapping line of small capital keys and values; chosen by the vault setting `composure-properties-display` and overridden per note by `composure-properties-strip` or `composure-properties-list` in `cssclasses`. The folded line, folding and every Properties control stay in both; the strip leaves out only the `cssclasses` row. Properties are not printed in either layout. Tags: restrained outline, accessible controls. HRs: clean thin rule with spacing. Footnotes, math, Mermaid, HTML, transclusions, search highlights, backlinks, editor selection, embeds and canvas should remain functional.
- Print/PDF: light paper/ink, no app chrome, preserve legible headings and images, avoid clipping and unnecessary page breaks, test native export; optional print rules after core parity.

## Settings and scope
MVP: both modes, all six levels, three native per-note classes, Reading View and Live Preview parity, responsive layout. Optional settings, changed in the companion plugin, for fonts, line spacing, text width, link colour, palettes and a few page elements; no setting replaces part of a note style's own look, such as its width, headings, callout layout or table alignment (COM-113: each style is designed as a whole, and a note changes its own width or table alignment with a class). Section numbering is a later opt-in visual experiment, not Markdown renumbering. Do not require any plugin to render; every default stays in the theme's CSS. Keep defaults coherent and minimise settings overload. Theme contains no JavaScript, network requests, telemetry or data writes. Optional companion plugin for convenient selection and for the theme's settings (decision 2026-12-17, COM-82). Do not bundle the plugin with the theme as a requirement.
