# Product

- Name: Composure. Tagline: "One theme. Many forms."
- What: an Obsidian community theme (CSS only) with considered typography and three per-note presentations: Technical, Editorial (default) and Portfolio. Optional companion plugin for choosing the presentation, separately packaged.
- Audience: Obsidian users who want notes that read like published documents: engineers (runbooks, specs), writers (essays, journals) and photographers or travellers (image-rich notes).
- Canonical intent: `docs/dev/specs/Specification.md`. Inspiration: Marxico's rendered Markdown, Swiss editorial typography, technical documentation, travel publications. No pixel-fidelity claim and no copied CSS or assets.
- Principles: hierarchy through type, weight, whitespace, rules and tonal shading, readable in greyscale; calm, not sterile; square geometry; colour only where functional; photographs untouched.
- Boundaries: no JavaScript, network requests, telemetry or data writes in the theme. A preset never changes note content, image order or semantics. Works without Style Settings and without the plugin. Native navigation, focus, selection and accessibility are preserved.

## Direction

1. Theme MVP: palette and six heading levels in light and dark, three presets, Reading View and Live Preview parity, elements, images, mobile, print.
2. Optional Style Settings controls (default preset, font, size, width, accent, heading treatments); keep the surface small.
3. Acceptance evidence and release preparation; owner approval of visual defaults.
4. Companion selector plugin prototype (`plugin/`), released independently.

## Unknowns

- Decision needed: owner approval of font, spacing and H2 treatment from real screenshots (release blocker).
- Windows, Linux, iOS and Android are untested.
- Decision needed before 1.0.0: whether the plugin moves to its own repository for directory submission.
