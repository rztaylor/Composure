# Changelog

Notable user-facing and release changes. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow semver.

## [Unreleased]

### Added

- Repository foundation: specification and design documents, test vault with fixture notes, and a deterministic build that produces `theme.css` from `src/`.
- Composure palette (soft paper and blue-grey ink) in light and dark mode, with link, rule and muted colours; text colours meet WCAG AA, checked by an automated test.
- Embedded Public Sans (Latin subset, SIL OFL 1.1) for note text and headings; a font chosen in Obsidian's Appearance settings still takes precedence.
- Six heading levels distinguishable in greyscale in Reading View and Live Preview: H1 40px with a thin rule, H2 32px, H3 26px with a subtle rule, H4 bold, H5 small capitals, H6 bold italic. The inline title reads as a page title.
- Editorial reading rhythm: 1.65 line height and a readable measure (at most 800px).
- Three per-note presentations chosen with `cssclasses`: `composure-technical` (1.5 line height, 850px measure, strong H1 rule, shaded H2 band, ruled H3), `composure-editorial` (the default) and `composure-portfolio` (1.7 line height, plain headings, prose at about 78 characters with images on a canvas up to 1100px wide). Each note keeps its own presentation in split panes; several Composure classes resolve Portfolio, then Technical, then Editorial; unrelated classes are ignored; embedded notes follow the note that embeds them; turning off Readable line length lets every presentation fill the pane.
- Considered everyday elements in every presentation, matching in Reading View and Live Preview, light and dark: quotations with a 4px rule on a subtle fill (structured in Technical, understated in Editorial, larger italic in Portfolio); lists with muted markers and nearly square task checkboxes whose completed state is checked, struck through and muted; tables with a shaded header and horizontal rules only (compact in Technical); code on a neutral surface with restrained syntax colours that meet WCAG AA, square corners and a copy button that keyboard users can reach; inline code in muted red; links underlined, with unresolved links dotted and external links marked by an arrow; thin horizontal rules and outlined tags.

### Changed

- Long code lines scroll inside the block in Reading View instead of wrapping (Live Preview still wraps them).

### Fixed

- In Live Preview, code blocks used a narrower measure than the surrounding text.
