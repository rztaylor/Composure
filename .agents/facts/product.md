# Product

- Name: Composure. Tagline: "One theme. Many forms."
- What: an Obsidian community theme (CSS only) with considered typography and a plain default note style, Everyday, for every note without a style class (COM-92; a vault can set another default note style, and `composure-everyday` keeps a note out of it: COM-126), and three note styles chosen per note: Technical, Editorial and Portfolio. Optional companion plugin for choosing the note style, separately packaged.
- Naming (COM-53, owner, 2026-12-16): user-facing text says "note style" (short form "style"), never "presentation". Class names, setting ids, the guide's file name `presentations.md`, CSS identifiers and developer docs keep the older word.
- Audience: Obsidian users who want notes that read like published documents: engineers (runbooks, specs), writers (essays, journals) and photographers or travellers (image-rich notes).
- Canonical intent: `docs/dev/specs/Specification.md`. Inspiration: Marxico's rendered Markdown, Swiss editorial typography, technical documentation, travel publications. No pixel-fidelity claim and no copied CSS or assets.
- Principles: hierarchy through type, weight, whitespace, rules and tonal shading, readable in greyscale; calm, not sterile; square geometry; colour only where functional; photographs untouched.
- Boundaries: no JavaScript, network requests, telemetry or data writes in the theme. A preset never changes note content, image order or semantics. Fully usable without the companion plugin: every default is in CSS, and the plugin only changes settings. Native navigation, focus, selection and accessibility are preserved.

## Direction

1. Theme MVP: palette and six heading levels in light and dark, three presets, Reading View and Live Preview parity, elements, images, mobile, print.
2. Optional settings (each style's default width, font, width, link colour, heading treatments, palettes and more); keep the surface small. Changed through the companion plugin from 2026-12-17 (COM-82: contract COM-83, plugin page CCP-25, Style Settings block removed in COM-84); Style Settings was the first mechanism and is no longer supported.
3. Acceptance evidence and release preparation; owner approval of visual defaults.
4. Companion plugin, Composure Companion, in its own repository (`rztaylor/composure-companion`), released independently.

## Unknowns

- Decision needed: owner approval of font, spacing and H2 treatment from real screenshots (release blocker).
- Windows, Linux, iOS and Android are untested.
