# Changelog

Notable user-facing and release changes. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow semver.

## [Unreleased]

### Added

- Repository foundation: specification and design documents, test vault with fixture notes, and a deterministic build that produces `theme.css` from `src/`.
- Composure palette (soft paper and blue-grey ink) in light and dark mode, with link, rule and muted colours; text colours meet WCAG AA, checked by an automated test.
- Embedded Public Sans (Latin subset, SIL OFL 1.1) for note text and headings; a font chosen in Obsidian's Appearance settings still takes precedence.
- Six heading levels distinguishable in greyscale in Reading View and Live Preview: H1 40px with a thin rule, H2 32px, H3 26px with a subtle rule, H4 bold, H5 small capitals, H6 bold italic. The inline title reads as a page title.
- Editorial reading rhythm: 1.65 line height and a readable measure (at most 800px).
