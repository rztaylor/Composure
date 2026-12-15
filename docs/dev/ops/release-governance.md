# Release governance

Composure has not been released. The first release is 1.0.0 of the theme, followed by 1.0.0 of the companion plugin from its own repository (owner, 2026-12-12). This records the policy releases follow; `.agents/facts/release.md` is the short form agents read.

## Versioning and tags

Semver. The git tag equals `version` in `manifest.json` exactly, with no `v` prefix. Before 1.0.0 the visual defaults may change in any release. From 1.0.0 the three class names (`composure-technical`, `composure-editorial`, `composure-portfolio`) and the documented Style Settings ids are a public interface: renaming or removing one needs a major version.

## What a release contains

`theme.css` and `manifest.json` attached to a GitHub release named after the tag, plus `screenshot.png` (512 × 288) in the repository root for the theme directory. Release notes are that version's `CHANGELOG.md` section.

## Release blockers

A release is blocked until:

- `npm run validate` passes on the tagged commit;
- the acceptance matrix in `docs/dev/specs/Acceptance.md` has recorded evidence from actual Obsidian, with untested platforms named;
- the owner has approved the font, spacing and H2 treatment from real screenshots (done 2026-12-12, COM-33);
- no private reference image or unlicensed asset is in the repository, and embedded fonts carry their licence notice.

## Support boundaries

Desktop on macOS is tested during development. Windows, Linux, iOS and Android are untested until someone records evidence; say so in the release notes. Minimum Obsidian version is the one in `manifest.json` (1.4.5 for the theme, 1.4.4 for the plugin), set from research into the features each needs (COM-35); only 1.15.1 is tested, so the release notes say the minimum is researched, not tested, and name the installer and iOS limits recorded in the decision log.

## Publishing

Pushing a version tag publishes the release. `.github/workflows/release.yml` runs on tags shaped `x.y.z` or `x.y.z-pre` (never with a `v`) and does two things in two jobs:

1. **validate** (read-only): checks that the tag equals `version` in `manifest.json` and in `package.json` (`node scripts/version.mjs --check <tag>`), runs `npm run validate` on the tagged commit, and takes the release notes from the changelog (`node scripts/release-notes.mjs <tag>`). Any failure stops the run and nothing is published.
2. **publish** (`contents: write`, the only job with write access, and it runs no code from the repository): creates a GitHub release named after the tag with `theme.css` and `manifest.json` attached and the notes as its body. A tag with a pre-release part (`1.0.0-rc.1`) is published as a pre-release.

Re-running the workflow, or deleting and pushing the same tag again, updates the existing release and replaces its two files; it never makes a second release. The release is created only if the tag exists on GitHub.

### Steps for a release

1. On a branch: `npm run bump -- 1.0.0`. This sets the version in `manifest.json` and `package.json` and moves the changelog's Unreleased entries under `## [1.0.0] - <today>`. Read the section through: it becomes the release notes word for word. Add the support boundaries above if they are not there.
2. Open the pull request, let CI pass, and have the owner merge it.
3. Tag the merge commit on `main` with the bare version and push the tag: `git tag 1.0.0 && git push origin 1.0.0`. The owner does this, or asks for it; a tag is a publication.
4. Watch the Release workflow, then read the release page: title, notes, two assets.

The community directory reads `manifest.json` at HEAD of the default branch and picks up later releases from new tags, so step 2 must be merged before step 3.

### Pre-releases and beta testers

`npm run bump -- 1.0.0-rc.1` sets the two versions and leaves the changelog alone; a pre-release's notes are the Unreleased section. Tagging that commit publishes a GitHub pre-release, which is a named snapshot someone can install by hand (copy the two files into `<vault>/.obsidian/themes/Composure/`).

BRAT does not use releases for themes. It downloads `theme.css` (or `theme-beta.css`, if one exists) and `manifest.json` from the root of the default branch at HEAD, and notices an update when the CSS changes (BRAT 2.2.0 source, read 2026-12-14; see the decision log). So a tester who adds `rztaylor/Composure` in BRAT gets whatever is on `main`, with or without a tag, and cannot choose a version. To put a candidate in front of BRAT testers, merge it to `main`. A pre-release version in `manifest.json` on `main` is what the directory would read, so set the final version before the listing goes live.

### Submission

Submission to the community directory is no longer a pull request to `obsidian-releases`: sign in at community.obsidian.md with an Obsidian account, link GitHub and add the entry. The directory reads `manifest.json` at HEAD of the repository's default branch, then runs an automated review; later releases are picked up from new tags. See `docs/dev/specs/References.md`.

### Rollback

Delete the release and the tag (`gh release delete <tag> --cleanup-tag`), fix, and tag a new patch version. Do not move a published stable tag to another commit.

### Not used

Checksums, signing, SBOM and attestation. The two assets are plain text built from the tagged commit, and the committed `theme.css` is checked against the sources by `npm run validate` before publishing. Actions are pinned to major versions (`actions/checkout@v4` and the like), not commit hashes.
