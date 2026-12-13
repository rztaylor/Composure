# Docs

- `README.md`: orientation, how to choose a presentation, install, links.
- `docs/dev/specs/`: `Specification.md` (product and visual intent), `Implementation-architecture.md`, `Acceptance.md` (the acceptance matrix), `References.md`. These came from the design hand-off; correct them when testing proves a statement wrong and note the deviation in the decision log.
- `docs/dev/decisions.md`: durable decisions, newest first.
- `docs/dev/guides/`: developer guides, for example DOM findings and selector notes from the running app.
- `docs/dev/ops/release-governance.md`: release policy. `docs/dev/ops/Acceptance-evidence.md`: results of the acceptance matrix (versions, measurements, defects, untested platforms); its images are in `docs/media/evidence/` (JPEG or PNG, downscaled; keep the folder small).
- `docs/dev/design/mockups/`: design prototype. `docs/dev/design/references/`: private, ignored by git.
- `docs/media/`: screenshots used by the README and the theme listing (actual Obsidian only); `screenshot.png` (512 × 288) is in the repository root.
- Listing posters (COM-52): `docs/media/poster/poster-1-main.html` (the listing image: `screenshot.png`, and `docs/media/composure-listing@2x.png` in the README) and `poster-2-devices.html` (second image for the theme page, `docs/media/composure-devices@2x.png`), built from real captures in `docs/media/poster/captures/`. Regenerate: `node scripts/capture-poster.mjs` (drives the running Obsidian through its CLI, test vault only, macOS), then `node scripts/render-poster.mjs` (local headless Chromium; `CHROME` overrides) into the git-ignored `docs/media/poster/out/`, then copy `out/poster-1-main.png` to `screenshot.png` and the `@2x` files into `docs/media/`. The captured notes are `composure-test-vault/Showcase/`. Marketing wording (owner, 2026-12-13): say the styles can be mixed note by note; show rich notes and the whole app, light and dark. Community listing (owner, 2026-12-13): a draft listing exists in Obsidian's community directory. It takes up to five desktop and five mobile screenshots; `screenshot.png` counts as the first desktop one. It also needs a short and a long description. Remaining work is COM-59.
- `docs/user/`: user guide, created when the README is no longer enough.
- `CHANGELOG.md`: Keep a Changelog format with an `Unreleased` section; curated entries for user-visible, release and compatibility changes.
- Style: British English, plain sentences, no claims of production readiness without in-app tests. CSS identifiers use American spelling.
