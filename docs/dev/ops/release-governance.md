# Release governance

Composure 1.0.0 was released on 2026-12-22, as was 1.0.0 of the companion plugin from its own repository; 1.0.1 (2026-12-24) carries the fixes for Obsidian 1.16. This records the policy releases follow; `.agents/facts/release.md` is the short form agents read.

## Versioning and tags

Semver. The git tag equals `version` in `manifest.json` exactly, with no `v` prefix. Before 1.0.0 the visual defaults may change in any release. From 1.0.0 the three class names (`composure-technical`, `composure-editorial`, `composure-portfolio`) and the setting ids, classes and variables in the settings contract (`settings-contract.json`) are a public interface: renaming or removing one needs a major version.

## What a release contains

`theme.css` and `manifest.json` attached to a GitHub release named after the tag, plus `screenshot.png` (512 × 288) in the repository root for the theme directory. Release notes are that version's `CHANGELOG.md` section.

## Release blockers

A release is blocked until:

- `npm run validate` passes on the tagged commit;
- the acceptance matrix in `docs/dev/specs/Acceptance.md` has recorded evidence from actual Obsidian, with untested platforms named;
- the owner has approved the font, spacing and H2 treatment from real screenshots (done 2026-12-12, COM-33);
- no private reference image or unlicensed asset is in the repository, and embedded fonts carry their licence notice.

## Support boundaries

Desktop on macOS is tested during development. Windows, Linux, iOS and Android are untested until someone records evidence; say so in the release notes. Minimum Obsidian version is the one in `manifest.json` (1.4.5 for the theme, 1.4.4 for the plugin), set from research into the features each needs (COM-35); only 1.15.1 and 1.16.2 are tested, so the release notes say the minimum is researched, not tested, and name the installer and iOS limits recorded in the decision log.

## Publishing

Pushing a version tag publishes the release. `.github/workflows/release.yml` runs on tags shaped `x.y.z` or `x.y.z-pre` (never with a `v`) and does two things in two jobs:

1. **validate** (read-only): checks that the tag equals `version` in `manifest.json` and in `package.json` (`node scripts/version.mjs --check <tag>`), runs `npm run validate` on the tagged commit, and takes the release notes from the changelog (`node scripts/release-notes.mjs <tag>`). Any failure stops the run and nothing is published.
2. **publish** (`contents: write`, the only job with write access, and it runs no code from the repository): creates a GitHub release named after the tag with `theme.css` and `manifest.json` attached and the notes as its body. A tag with a pre-release part (`1.0.0-rc.1`) is published as a pre-release.

Re-running the workflow, or deleting and pushing the same tag again, updates the existing release and replaces its two files; it never makes a second release. The release is created only if the tag exists on GitHub.

### Steps for a release

1. On a branch: `npm run bump -- 1.0.0`. This sets the version in `manifest.json` and `package.json`, rebuilds `theme.css` (its banner names the version) and moves the changelog's Unreleased entries under `## [1.0.0] - <today>`. Read the section through: it becomes the release notes word for word. Add the support boundaries above if they are not there.
2. Open the pull request, let CI pass, and have the owner merge it.
3. Tag the merge commit on `main` with the bare version and push the tag: `git tag 1.0.0 && git push origin 1.0.0`. The owner does this, or asks for it; a tag is a publication.
4. Watch the Release workflow, then read the release page: title, notes, two assets.

The community directory reads `manifest.json` at HEAD of the default branch and picks up later releases from new tags, so step 2 must be merged before step 3.

### Pre-releases and beta testers

`npm run bump -- 1.0.0-rc.1` sets the two versions and leaves the changelog alone; a pre-release's notes are the Unreleased section. Tagging that commit publishes a GitHub pre-release, which is a named snapshot someone can install by hand (copy the two files into `<vault>/.obsidian/themes/Composure/`).

BRAT does not use releases for themes. It downloads `theme.css` (or `theme-beta.css`, if one exists) and `manifest.json` from the root of the default branch at HEAD, and notices an update when the CSS changes (BRAT 2.2.0 source, read 2026-12-14; see the decision log). So a tester who adds `rztaylor/Composure` in BRAT gets whatever is on `main`, with or without a tag, and cannot choose a version. To put a candidate in front of BRAT testers, merge it to `main`. A pre-release version in `manifest.json` on `main` is what the directory would read, so set the final version before the listing goes live.

### Submission

Submission to the community directory is no longer a pull request to `obsidian-releases`: sign in at community.obsidian.md with an Obsidian account, link GitHub and add the entry. The directory reads `manifest.json` at HEAD of the repository's default branch, then runs an automated review; later releases are picked up from new tags. See `docs/dev/specs/References.md`.

When adding the entry, the form also asks for the **screenshot path** (`screenshot.png`) and the **supported modes** (both Dark and Light). After each release the directory scans the manifest, the release assets and the source, and rates each result as an error, a warning, a recommendation or a pass; only errors block installing. **Review branch → Run preview scan** on the entry runs the same scan on a branch, tag or commit before a release.

Listing images (edited under **Edit listing**): up to 5 desktop screenshots at 1200 × 800 and up to 5 mobile screenshots at 900 × 1600, JPEG, PNG or WebP, at most 5 MB each.

### Guidelines check (COM-40, 2026-12-16)

Checked against Obsidian's developer docs as published in `obsidianmd/obsidian-developer-docs` (theme pages last changed 2026-12-03): *Submit your theme*, *Theme guidelines*, *Developer policies*, *Manage your plugin or theme*, *Set up and claim*, the *Manifest* reference and the theme self-critique checklist. The docs.obsidian.md URLs for these pages moved (the old `Themes/Releasing/…` paths return Not Found); they now live under `Themes/App themes/` and `Community directory/`.

| Requirement | Result |
|---|---|
| `README.md`, `LICENSE`, `manifest.json` and a screenshot in the repository root | Pass |
| Screenshot about 512 × 288 | Pass: `screenshot.png` is 512 × 288 |
| Manifest: `name`, `version` (x.y.z), `minAppVersion`, `author` required; `authorUrl`, `fundingUrl` optional | Pass: no `fundingUrl` |
| Name: short, Basic Latin, no "Theme", no "Obsidian", unique, cannot change after submission | Pass: "Composure", checked unique in COM-32 |
| Release tag equals the manifest `version`; release carries `manifest.json` and `theme.css` | Pass in the workflow (COM-38); live run still to do |
| No network: no remote fonts or images, no telemetry, nothing that updates itself | Pass: `test/build.test.mjs` refuses remote `url()` and `@import`; the quotation marks are inline `data:` SVG; Public Sans is embedded |
| Licence file, the licences of included work honoured and credited in the README | Pass: MIT, plus Public Sans (OFL, embedded with its licence) and Flexoki (MIT, notice in `theme.css`) credited |
| No suggestion of being a first-party Obsidian product | Pass |
| Use CSS variables; low-specificity selectors | Pass: tokens on Obsidian's variables, custom rules inside `:where()`. Tokens are set at the note wrapper, not `body`, on purpose (per-note styles; see the decision log) |
| Avoid `!important` | Recommendation, two uses, each overriding something Obsidian sets with `!important` or inline: the featured quote's `contain` in Live Preview (`60-quotes.css`) and the hover preview image's inline `max-width` (`70-images.css`). A user snippet can still override them with its own `!important`. Kept. (A third, hiding controls in print, needed only more selector weight and was removed in COM-118.) |
| Avoid `:has()` unless necessary (performance, especially Canvas) | Recommendation; used for images, quotations, the opening paragraph, editor headings and print, all scoped to Markdown views or print. Measured (COM-77, below): no noticeable cost |
| No vertical margins on Live Preview editor lines | Pass: vertical margins only inside rendered widgets (callouts, figures, properties), never on `.cm-line` |
| Name the minimum installer when using recent CSS | Fixed: the README's Compatibility now names the installer (about 1.2.7, confirmed 1.4.5) besides iOS 16.4 |
| Automated scan | Run by the owner on 2026-12-22; see the next section |

### Preview scan (COM-116, 2026-12-22)

The owner ran **Run preview scan** on `main`. It reported only warnings, about 110 flagged places. What is known about the scorecard comes from reading some 140 public theme scorecards (inferred, not documented, and the scanner may change): the level counts every flagged place, not every rule (none is Passed, up to 30 Satisfactory, from about 34 Caution, from about 600 Risks); the size warning appears for a release `theme.css` above about 100 KiB, counted raw, embedded fonts included.

| Warning | Places | Result |
|---|---|---|
| `authorUrl` points at the theme's repository | 1 | Fixed: the manifest names the author's profile; the banner of `theme.css` takes the repository from `package.json` (`homepage`) |
| `:dir()` not supported at 1.4.5 | 2 | Fixed: right to left is read from Obsidian's classes (`.mod-rtl`, `.is-rtl`, `.rtl`), as its own style sheet does. A direction that comes only from a `dir` attribute is no longer seen; Obsidian puts none on a callout or on Properties |
| `text-decoration` partly supported | 5 | Fixed: link underlines are one `text-decoration` built from tokens (`64-links.css`). Same rendering, measured in Obsidian 1.15.1, except that a Live Preview link's underline now takes the full link colour on hover, as it always did in Reading View |
| Multi-column partly supported | 5 | Fixed: `gap` for `column-gap` in the bare callout's grid; `page-break-*` for `break-*` in print (Chromium reads them as the same properties). The theme never used multi-column layout |
| `display: contents` partly supported | 2 | Silenced, not changed: the keyword is read from a token, `--composure-display-unboxed`. The old Chromium fault behind the warning concerns buttons and tables; the theme uses it on two plain `div`s |
| Unknown type selector `mjx-container` | 1 | Fixed: `.MathJax[display="true"]` |
| Avoid `!important` | 3 | 2 since COM-118: print hides its controls by selector weight instead. The other two stay, as in the guidelines check above |
| Avoid `:has()` | 91 | Reduced to 30 in COM-118, with no change in what any rule matches: a condition several rules share (an image-only paragraph or editor line, a blank editor line, a quotation's byline list) is written once as the parent of nested rules, and several `:has()` on one element are merged into one list. The rescan of 2026-12-22 counted exactly the written `:has(`, so this is what the scan sees. A second pass (owner's choice, 2026-12-22) took it to 26 with no visible change: the canvas width moved from the image paragraph's block to the paragraph, and the Live Preview hero limit to the embed. With 2 `!important` and the size warning the theme stands at 29 flagged places |
| Theme CSS larger than recommended | 1 | Kept. `theme.css` is about 420 KB: 226 KB the four embedded fonts, 82 KB comments, 120 KB rules. Under 100 KiB is out of reach with the fonts embedded, so Passed is too |

The four browser-feature warnings come from stylelint's `plugin/no-unsupported-browser-features` (doiuse and caniuse data): run against `chrome 114`, the engine of the 1.4.5 installer, it flags the same lines as the scan (and CSS nesting, which the scan does not report). In each case the feature works in that engine and the warning concerns a part the theme does not use, so an equivalent spelling was enough; raising `minAppVersion` would have cleared only `:dir()` (Chromium 120). `test/build.test.mjs` keeps the flagged spellings out. The fixes were checked with that local run, not yet with a second preview scan.

Dead CSS was looked for as a way to the size limit: every selector in `theme.css` was tried against all 43 fixture notes in Reading View and Live Preview (Obsidian 1.15.1). The 89 that matched nothing all belong to a state the walk did not enter (a setting, print, a phone, right to left, a hover preview, Dataview, a selected image). What the removal of the heading treatments (COM-113) left is token plumbing, not rules: the editor and Reading View still read H1 and H3 fill, padding and rule-above tokens and a start-edge border that no style sets. One token nothing read was removed here; the rest went in COM-117 (about 7 KB of `theme.css`).

### Performance check (COM-77, 2026-12-21)

Obsidian 1.15.1, macOS, 1400 × 1000 window, theme as of COM-105. A 2,017-line Editorial note with 60 images in Live Preview, and a Canvas of 60 cards showing Fixtures notes, about 20 loaded at a time. Each was measured with the default theme, with Composure, and with Composure after deleting its 42 `:has()` rules from the loaded style sheet. Times are milliseconds. "Style" is the browser's own style recalculation time per step (DevTools `Performance.getMetrics`).

| Step | Default theme | Composure | Composure without `:has()` |
|---|---|---|---|
| Type a character, middle of the note: median (style) | 2.7–3.0 (0.10–0.14) | 2.5 (0.12–0.13) | 2.5–2.6 (0.11) |
| New line, middle of the note: median (style) | 2.9–3.1 (0.53–0.59) | 2.9–3.1 (0.81–0.87) | 2.9–3.0 (0.72–0.73) |
| Scroll 250px: median frame (style) | 5.7–5.8 (0.36–0.37) | 5.8–5.9 (0.53–0.55) | 5.8 (0.42–0.43) |
| Pan the Canvas: median frame (style) | 6.1 (1.2) | 6.1 (3.1) | 6.1 (2.6) |
| Pan the Canvas: frames over 33 ms, of 90 | 2 (2–3) | 5 (4–5) | 4 (3–5) |

Typing and scrolling are as quick as with the default theme. While panning a busy Canvas, Composure has a few more slow frames than the default theme, as new cards are drawn; they remain without `:has()`, so the selector is not their cause. `:has()` itself adds about 0.5 ms of style work to a Canvas step, nearly all from the Live Preview rules in `50-editor.css`; the image and quotation rules cost nothing measurable. Narrowing the broadest of those conditions (`:has(+ :not(.cm-line))`) gave no gain and was not kept. No rule was changed. Ranges are two rounds for the note and five for the Canvas, in changing order. Not measured: slower computers and phones.

### Rollback

Delete the release and the tag (`gh release delete <tag> --cleanup-tag`), fix, and tag a new patch version. Do not move a published stable tag to another commit.

### Not used

Checksums, signing, SBOM and attestation. The two assets are plain text built from the tagged commit, and the committed `theme.css` is checked against the sources by `npm run validate` before publishing. Actions are pinned to major versions (`actions/checkout@v4` and the like), not commit hashes.
