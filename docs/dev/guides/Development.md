# Development

How to build, test and release the theme. For users, see the [README](../../../README.md) and the [user guide](../../user/README.md).

## Build and try it

No dependencies to install; Node 22 or later.

| Command | What it does |
|---|---|
| `npm run build` | Builds `theme.css` from the partials in `src/`. Never edit `theme.css` by hand; commit the rebuilt file with the change. |
| `npm run vault` | Builds, then copies the theme into `composure-test-vault/.obsidian/themes/Composure/`. |
| `npm run vault:patchwork` | Installs the latest [Patchwork](https://github.com/rztaylor/Patchwork) release into the test vault, checking each file against the release's published SHA-256 digest and keeping Patchwork's settings. Run it again when Patchwork releases a new version, then reload Obsidian. Needs the network. |
| `npm test` | Build checks (deterministic, up to date, no network references), contrast checks and unit tests. |
| `npm run validate` | What CI runs: `build --check`, then the tests. |
| `npm run bump -- <version>` | Sets the version in `manifest.json` and `package.json` together. |

Open `composure-test-vault/` as a vault in Obsidian and pick Composure under Settings → Appearance. `Start.md` links to every demo and fixture. The demos and the Patchwork fixtures use the Patchwork plugin. Test only in this vault.

To try the theme in another vault, copy `theme.css` and `manifest.json` into `<vault>/.obsidian/themes/Composure/`.

## Screenshots

Screenshots in the documentation are actual Obsidian, never the design prototype. Two scripts drive the running app through the Obsidian CLI, in the test vault only (macOS):

- `node scripts/capture-guide.mjs` retakes the user guide's pictures in `docs/media/guide/`. Pass part of a name to retake some of them, for example `node scripts/capture-guide.mjs quotes`. Keep the captions in `docs/user/` in step with the shot list.
- `node scripts/capture-deck.mjs`, then `node scripts/render-deck.mjs`, rebuild the README's slides in `docs/media/deck/`. The slides are HTML pages that place real captures under drawn headings and notes.
- `node scripts/capture-poster.mjs`, then `node scripts/render-poster.mjs`, rebuild the listing posters; see `.agents/facts/docs.md`.

## Where things are

- [Specification](../specs/Specification.md): product and visual intent.
- [Implementation architecture](../specs/Implementation-architecture.md): build, persistence contract, optional plugin.
- [Acceptance criteria](../specs/Acceptance.md), the [acceptance evidence](../ops/Acceptance-evidence.md) (what was and was not tested) and [references](../specs/References.md).
- [Decisions](../decisions.md) and the [changelog](../../../CHANGELOG.md).
- [Obsidian DOM notes](Obsidian-DOM-notes.md): selectors, variables and API findings from the running app.
- [Settings contract](Settings-contract.md): the list of settings the companion plugin sets, its format and when its version changes.
- [Release governance](../ops/release-governance.md): versioning, blockers and how a release is published.
- Design prototype: open `docs/dev/design/mockups/preview.html` in a browser. It illustrates the design; it is not a screenshot of the theme.
- Project facts for agents and contributors: `.agents/facts/`, and `AGENTS.md` for the working rules.

## The companion plugin

[Composure Companion](https://github.com/rztaylor/composure-companion) lives in its own repository and is versioned and released separately. Nothing here depends on it. Checked out beside this repository, its `npm run vault` installs it into this repository's test vault.
