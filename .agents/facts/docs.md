# Docs

- `README.md`: orientation, how to choose a presentation, install, links.
- `docs/dev/specs/`: `Specification.md` (product and visual intent), `Implementation-architecture.md`, `Acceptance.md` (the acceptance matrix), `References.md`. These came from the design hand-off; correct them when testing proves a statement wrong and note the deviation in the decision log.
- `docs/dev/decisions.md`: durable decisions, newest first.
- `docs/dev/guides/`: developer guides, for example DOM findings and selector notes from the running app.
- `docs/dev/ops/release-governance.md`: release policy. `docs/dev/ops/Acceptance-evidence.md`: results of the acceptance matrix (versions, measurements, defects, untested platforms); its images are in `docs/media/evidence/` (JPEG or PNG, downscaled; keep the folder small).
- `docs/dev/walkthrough/`: the walk-through of what was built, as one Markdown document plus the source of the deck it was first given as (`deck/`); its screenshots are in `docs/media/walkthrough/`. A dated snapshot (12 December 2026, after PRs 1–16), not kept up to date: source material for the README and the user guide. The decision log wins where they differ.
- `docs/dev/design/mockups/`: design prototype. `docs/dev/design/references/`: private, ignored by git.
- `docs/media/`: screenshots used by the README and the theme listing (actual Obsidian only); `screenshot.png` (512 × 288) is in the repository root.
- `docs/user/`: user guide, created when the README is no longer enough.
- `CHANGELOG.md`: Keep a Changelog format with an `Unreleased` section; curated entries for user-visible, release and compatibility changes.
- Style: British English, plain sentences, no claims of production readiness without in-app tests. CSS identifiers use American spelling.
