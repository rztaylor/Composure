# Release governance

Composure has not been released. This records the policy the first release will follow; `.agents/facts/release.md` is the short form agents read.

## Versioning and tags

Semver. The git tag equals `version` in `manifest.json` exactly, with no `v` prefix. Before 1.0.0 the visual defaults may change in any release. From 1.0.0 the three class names (`composure-technical`, `composure-editorial`, `composure-portfolio`) and the documented Style Settings ids are a public interface: renaming or removing one needs a major version.

## What a release contains

`theme.css` and `manifest.json` attached to a GitHub release named after the tag, plus `screenshot.png` (512 × 288) in the repository root for the theme directory. Release notes are that version's `CHANGELOG.md` section.

## Release blockers

A release is blocked until:

- `npm run validate` passes on the tagged commit;
- the acceptance matrix in `docs/dev/specs/Acceptance.md` has recorded evidence from actual Obsidian, with untested platforms named;
- the owner has approved the font, spacing and H2 treatment from real screenshots;
- the theme name has been rechecked against the official registry;
- no private reference image or unlicensed asset is in the repository, and embedded fonts carry their licence notice.

## Support boundaries

Desktop on macOS is tested during development. Windows, Linux, iOS and Android are untested until someone records evidence; say so in the release notes. Minimum Obsidian version is the one in `manifest.json`, set from testing rather than chosen arbitrarily.

## Publishing

No hosted release workflow exists yet. A release is made by hand: set the version in `manifest.json` and `package.json`, rename `[Unreleased]` in the changelog, merge, tag `main`, and create the GitHub release with the two files. Submission to the community directory follows the current official process (see `docs/dev/specs/References.md`). Rollback: delete the release and tag, fix, and tag a new patch version.
