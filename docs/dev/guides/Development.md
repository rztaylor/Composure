# Development

How to build, test and release the theme. For users, see the [README](../../../README.md) and the [user guide](../../user/README.md).

## Build and try it

No dependencies to install; Node 22 or later.

| Command | What it does |
|---|---|
| `make run` | Builds and installs the theme and, when it is checked out beside this repository, the companion plugin, each from its current branch, uncommitted changes included. Then opens the test vault, or reloads it if it was open. From a git worktree it installs that worktree's theme into the main checkout's vault, the one Obsidian knows. `PLUGIN=<folder>` takes the plugin from elsewhere; `make install` installs without opening. |
| `make build` | Builds `theme.css` from the partials in `src/`. Never edit `theme.css` by hand; commit the rebuilt file with the change. |
| `make install-theme` | Builds, then copies only the theme into `composure-test-vault/.obsidian/themes/Composure/`. `make install-plugin` does the same for the plugin. |
| `make install-patchwork` | Installs the latest [Patchwork](https://github.com/rztaylor/Patchwork) release into the test vault, checking each file against the release's published SHA-256 digest and keeping Patchwork's settings. Run it again when Patchwork releases a new version, then reload Obsidian. Needs the network. |
| `make test` | Build checks (deterministic, up to date, no network references), contrast checks and unit tests. |
| `make check` | What CI runs: `build --check`, then the tests. |
| `make bump VERSION=<version>` | Sets the version in `manifest.json` and `package.json` together. |
| `make release-notes VERSION=<version>` | Prints that version's release notes from the changelog. |

Open `composure-test-vault/` as a vault in Obsidian and pick Composure under Settings → Appearance. `Start.md` links to every demo and fixture. The demos and the Patchwork fixtures use the Patchwork plugin. Test only in this vault.

To try the theme in another vault, copy `theme.css` and `manifest.json` into `<vault>/.obsidian/themes/Composure/`.

## Embedded fonts

The fonts in `src/fonts/` are inlined into `theme.css` by the build. Each has a `/*! */` notice in `src/10-fonts.css` with a ` * @licence-text fonts/<file>` line, which the build replaces with that licence's full text, and a decision entry recording its source, version, licence and subset.

`scripts/subset-fonts.py source-serif <folder>` and `scripts/subset-fonts.py public-sans <folder>` make the subsets with Python's fontTools. A maintainer runs it by hand; the build, the tests and CI need only Node.

Its header lists the commands: a virtual environment in `.cache/venv` with the pinned `fonttools` and `brotli`, the upstream variable fonts and licence downloaded into `.cache/` (git-ignored), then the script with that folder. It reproduces the committed files byte for byte, and stops if a Source Serif 4 name record other than the copyright and trademark notices still says "Source". Rebuild `theme.css` afterwards. `test/fonts.test.mjs` reads the name records of every font in `src/fonts/` and fails if one does not carry its Composure family name.

## Screenshots

Screenshots in the documentation are actual Obsidian, never the design prototype. Two scripts drive the running app through the Obsidian CLI, in the test vault only (macOS):

- `node scripts/capture-guide.mjs` retakes the user guide's pictures in `docs/media/guide/`. Pass part of a name to retake some of them, for example `node scripts/capture-guide.mjs quotes`. Keep the captions in `docs/user/` in step with the shot list.
- `node scripts/capture-deck.mjs`, then `node scripts/render-deck.mjs`, rebuild the README's slides in `docs/media/deck/`. The slides are HTML pages that place real captures under drawn headings and notes.
- `node scripts/capture-poster.mjs`, then `node scripts/render-poster.mjs`, rebuild the listing posters; see `.agents/facts/docs.md`.

## Driving Obsidian by hand

Call the Obsidian CLI through the wrapper, never bare: `node scripts/obsidian.mjs <command> [key=value ...]`, for example `node scripts/obsidian.mjs eval code="app.vault.getName()"`. It always uses the test vault, stops a call with no answer after 20 seconds (`--timeout=<seconds>`; exit 124), exits 1 when the tool prints `Error:` (the bare tool exits 0 then), restores a minimised window before `dev:screenshot`, and retries only with `--retry`. A bare call can wait forever: an eval whose promise never settles, a stop signal the tool ignores, or a screenshot of a minimised window. The capture scripts use the same code (`scripts/run.mjs`).

### Agent hooks

`.claude/settings.json` (checked in; the rest of `.claude/` is not) adds a Claude Code hook before every Bash command: `scripts/hooks/obsidian-guard.mjs` refuses a command that runs the CLI directly and points to the wrapper. It matches the tool's name only where the shell runs it as a command, not in a path, an argument or backticks (`scripts/obsidian.mjs`, `grep obsidian`); `test/obsidian-guard.test.mjs` lists both kinds. A line of a heredoc that itself starts with the bare name followed by a space is refused too; reword it. A session loads the hook when it starts.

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

[Composure Companion](https://github.com/rztaylor/composure-companion) lives in its own repository and is versioned and released separately. Nothing here depends on it. Checked out beside this repository, its `make install` installs it into this repository's test vault, and `make run` here installs both and opens the vault.
