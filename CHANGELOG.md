# Changelog

Notable user-facing and release changes. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow semver.

## [Unreleased]

### Added

- A note's width is its own choice: `composure-standard`, `composure-wide` or `composure-full` in `cssclasses`, with a vault default in Style Settings. Full width fills the pane from its left margin. Technical notes now default to the same width as the other presentations.
- Featured quotes, in any presentation: `> [!quote|feature]` sets a quotation larger and in italic between rounded two-tone quotation marks hanging in the margins, with no rule, fill, icon or title. Plain quotations are unchanged. In every presentation, a quotation that ends in a one-item list (`> - Name`) or contains `<cite>` shows its attribution small and muted; in plain quotations the list form shows in Reading View and PDF only, in featured quotes in both views.
- Printed-manual callouts: `> [!tip|bare]` shows a callout as its icon, a thin rule in its colour, then the text, with no title and no tint. A Style Settings toggle (`composure-callouts-manual`) gives every callout this layout, with titles kept in bold beside the icon. Folding callouts keep their title and arrow; Patchwork collages are unchanged.
- Links to notes that do not exist yet have a red dotted underline under link-coloured text, in Reading View and Live Preview, so a missing note is easy to spot.
- Seamless embedded notes: `composure-embed-seamless` in a note's `cssclasses`, or the Style Settings toggle of the same name for every note, makes embedded notes, sections and blocks read as part of the page, with no rule, indent or label. Pointing at an embed shows a dashed outline and the open-link button.
- Table styles for a note, as classes in `cssclasses` that combine: `composure-table-numbers` (row numbers), `-striped`, `-grid` (a border on every cell), `-tabular` (aligned figures), `-small`, `-nowrap` and `-center`. Bases table views take stripes, gridlines, aligned figures and small text.
- Dataview tables look like the note's Markdown tables in every presentation: the same header, row lines, text size and spacing. The table style classes apply to them, gridlines and small text included; `composure-table-center` does not, because a Dataview table fills the width of the text.
- Colour palettes: Style Settings offers a Light palette and a Dark palette, chosen separately. Slate, the existing palette, stays the default; Graphite is new, with neutral grey paper and near-black ink. A palette changes colours only, and each passes the same contrast checks.
- Flexoki palette, in light and dark: warm paper, ink-like text and muted accents, from Steph Ango's Flexoki colour scheme (MIT). A few values are adjusted slightly to pass the contrast checks.
- Background contrast: Style Settings can put the sidebars and the note on one surface (Low contrast), set the panels a step darker in light mode (Raised) or use pure black in dark mode (True black, for OLED screens). Each works with every palette.
- Style Settings: Page title (Title, Ruled title, Quiet) sets how the file name above the note looks, on screen and in PDF export. Quiet lets a note's own first heading be its title.
- Repository foundation: specification and design documents, test vault with fixture notes, and a deterministic build that produces `theme.css` from `src/`.
- Composure palette (soft paper and blue-grey ink) in light and dark mode, with link, rule and muted colours; text colours meet WCAG AA, checked by an automated test.
- Inter for note text (the copy Obsidian ships) and an embedded Public Sans (Latin subset, SIL OFL 1.1) for headings and the page title, also the text fallback and a choice in Style Settings; a font chosen in Obsidian's Appearance settings still takes precedence.
- Six heading levels distinguishable in greyscale in Reading View and Live Preview: H1 40px with a thin rule, H2 32px, H3 26px with a subtle rule, H4 bold, H5 small capitals, H6 bold italic. The inline title reads as a page title.
- Editorial reading rhythm: 1.65 line height and a readable measure (about 72 characters, at most 760px).
- Three per-note presentations chosen with `cssclasses`: `composure-technical` (1.5 line height, 850px measure, strong H1 rule, shaded H2 band, ruled H3), `composure-editorial` (the default) and `composure-portfolio` (1.7 line height, plain headings, prose at about 78 characters with images on a canvas up to 1100px wide). Each note keeps its own presentation in split panes; several Composure classes resolve Portfolio, then Technical, then Editorial; unrelated classes are ignored; embedded notes follow the note that embeds them; turning off Readable line length lets every presentation fill the pane.
- Considered everyday elements in every presentation, matching in Reading View and Live Preview, light and dark: quotations with a 4px rule on a subtle fill (structured in Technical, understated in Editorial, larger italic in Portfolio); lists with muted markers and nearly square task checkboxes whose completed state is checked, struck through and muted; tables with a shaded header and horizontal rules only (compact in Technical); code on a neutral surface with restrained syntax colours that meet WCAG AA, square corners and a copy button that keyboard users can reach; inline code in muted red; links underlined, with unresolved links dotted and external links marked by an arrow; thin horizontal rules and outlined tags.
- Callouts, properties and embedded notes in the document style, in every presentation and both views: square callouts with a coloured rule, a faint tint of their colour, and an icon and title in semantic colours toned to the palette (each meets WCAG AA on its surface; compact in Technical, airy in Portfolio), with folding and nesting unchanged; properties as a quiet, still editable block of metadata with a small caps label, subdued labels and a closing hairline at the note's measure; embedded notes and block or heading embeds bounded by a thin grey rule with a small muted title. Mermaid diagrams, math, raw HTML, search highlights and backlinks in the document stay legible in light and dark.
- Photographs sit well in every presentation, in Reading View and Live Preview, light and dark: whole (aspect ratio kept, never cropped or filtered), square corners, never wider than the note and, without an explicit size, never taller than 80% of the window. Room around images is compact in Technical, balanced in Editorial and generous in Portfolio. Images on consecutive lines stack a small gutter apart; images on one line sit side by side. In Portfolio, images, figures, Patchwork galleries and collages may use a canvas up to 1100px wide (use Patchwork 1.1.1 or later, which keeps short gallery rows barely cropped at that width) while text stays at a comfortable measure, and wide tables grow into it when their content needs it. An image written as `![[photo.jpg|hero]]` runs the full width of the pane. Captions from `<figure>`/`<figcaption>` are small and muted; alt text is never shown as a caption. Sized images, audio, video and PDF embeds, and Patchwork's layouts keep their behaviour.
- An understated app frame in the Composure palette, light and dark: sidebars, tabs, title bar, status bar, menus, tooltips, the command palette, modals and Settings take the paper, chrome and blue-grey neutrals, with small square-ish corners and quiet shadows, while Obsidian's layout and behaviour stay as they are. Buttons, dropdowns, text fields and toggles are outlined clearly enough to find (3:1); keyboard focus rings are visible everywhere (including two places Obsidian left without one) whatever accent is chosen; the accent colour setting still tints selections, toggles and other interactive elements.
- Notes work on narrow panes and phones: large titles (inline title, H1, H2, H3) scale with the width of the pane rather than the window, side padding tightens on narrow panes, Portfolio's room around images eases on phones, property labels leave values more room, and no note scrolls sideways at 320px. Mobile chrome takes the palette with Obsidian's touch targets unchanged.
- Print and PDF export: always light (white paper, the theme's ink, pale fills kept) even from dark mode, in the note's own presentation. Headings stay with what follows; code wraps and tables fit the page instead of being cut off at its edge; images never run past a page; copy buttons, fold arrows and other controls are left out. Known limits are listed in the README.

- Screenshots of the three presentations in the README, and a listing image for the community theme directory (`screenshot.png`, from real Obsidian 1.15.1 captures), all taken in Obsidian 1.15.1. Acceptance results for macOS desktop, with the platforms not yet tested, are recorded in `docs/dev/ops/Acceptance-evidence.md`.

- Optional settings with the Style Settings plugin: the default presentation for notes without a Composure class (a class on a note always wins), the font (Inter, built-in Public Sans or the system font), the heading font (Public Sans or the same as the text; a font chosen in Appearance still takes precedence), line spacing and text width relative to each presentation, a link colour for light and dark, a treatment for each of H1, H2 and H3 (presentation default, plain, rule below, shaded band or left border) and monochrome callouts. The theme looks exactly the same without the plugin or with nothing changed. The ids are listed in the README.


### Changed

- Slate in light mode is slightly bluer: the page, sidebars, fills and rules now have the blue-grey character the dark mode already had. Links and inline code are a shade darker to keep their contrast.

- The optional companion plugin, Composure Companion, moved with its history to its own repository, [rztaylor/composure-companion](https://github.com/rztaylor/composure-companion), where its changes are now recorded. The theme never depended on it.

- The theme now declares Obsidian 1.4.5 as its minimum (was a provisional 1.9.0), the first public release with Properties. The minimums are researched, not tested: only 1.15.1 is tested. Use a current Obsidian installer; on iPhone and iPad, iOS 16.4 or later.
- Folded properties show as one quiet line with the number of properties and a muted chevron, closed by the same hairline as the open block; the heading shows a focus ring when reached with Tab.
- Code blocks stand apart from quotes, heading bands and callouts: a slightly darker, cooler surface with a hairline in light mode, a recessed well in dark mode; syntax colours still meet WCAG AA.
- List bullets are round in every presentation, Technical included, on screen and in PDF export.
- Long code lines scroll inside the block in Reading View instead of wrapping (Live Preview still wraps them).
- H1 and H2 sizes no longer depend on the window width; a narrow split pane on a wide screen now gets smaller titles too.

### Fixed

- Pictures in Patchwork collages and galleries fill their cells again, cropped by Patchwork as intended, instead of keeping their own shape and leaving an empty band in the cell.
- Shaded and left-border headings line up with the body text: the band or rule sits out in the margin instead of pushing the heading text inwards, in Reading View, Live Preview and PDF export.
- A Patchwork collage is no longer pushed down by the callout title gap.
- In Reading View, a heading after a callout, a math block or a raw HTML block now gets the same space above it as after a paragraph.
- Mermaid edge labels no longer have lines drawn through them, and raw HTML `<mark>` in Live Preview uses the theme's highlight colour.
- In Live Preview, code blocks used a narrower measure than the surrounding text.
- In Live Preview, the first heading of a note sat lower than in Reading View (about 30–50px lower below properties, 14px without them); it now sits at the same height in both views.
- On panes wider than the photograph, a hero image is no longer enlarged past its natural size in Reading View; both views show it at its own width, centred, and fill the pane only up to that width.
- Technical notes print square list bullets, as on screen, instead of round ones.
- On phones and other narrow panes, a code block's language label in Live Preview no longer covers the end of the first line of code.
