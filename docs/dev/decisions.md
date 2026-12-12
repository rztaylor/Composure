# Decisions

Durable product and architecture decisions, newest first. "Owner" is the repository owner. A default described as *proposed* has not been approved by the owner from real screenshots.

## 2026-12-12

- **Name: Composure.** Chosen as the working name after checking the official theme registry; no exact match found. Not trademark clearance; recheck before publishing. Alternatives considered: Continuum, Aldine, Paper & Slate, Temper (Baseline is taken). Detail in `docs/dev/specs/References.md`.
- **Default font: Public Sans, embedded (owner).** A Latin-subset Public Sans variable font (SIL OFL 1.1) is base64-embedded in `theme.css`, because a theme is a single CSS file and may not load remote assets. Inter is offered as a choice when installed locally; it is not embedded. User font overrides in Obsidian's settings are respected.
- **Companion plugin: prototype in this repository (owner).** Built after the theme is ready for review, as a separately packaged subproject under `plugin/`. The theme never depends on it.
- **Private references stay out of git.** The repository is public, so the Marxico screenshots live only in `docs/dev/design/references/`, which git ignores.
- **Travel photographs as fixtures (owner).** The owner's own photographs, already published in the Patchwork test vault with location data stripped, may be committed to `composure-test-vault/images/`.
- **Persistence contract: native `cssclasses`.** `composure-technical`, `composure-editorial`, `composure-portfolio`; Editorial when none is present. From the specification; no secondary property.
- **Built `theme.css` is committed.** Obsidian's theme directory reads `theme.css` and `manifest.json` from the repository root, so the build output is tracked and CI fails when it is stale.
- **Work tracking: Flashheart board, key `COM`.** Stacked pull requests, one per ticket; `gh` is approved for opening them (owner).
