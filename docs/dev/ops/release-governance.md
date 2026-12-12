# Release governance

Composure has not been released. The first release is 1.0.0 of the theme, followed by 1.0.0 of the companion plugin from its own repository (owner, 2026-12-12). This records the policy the first release will follow; `.agents/facts/release.md` is the short form agents read.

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

No hosted release workflow exists yet. A release is made by hand: set the version in `manifest.json` and `package.json`, rename `[Unreleased]` in the changelog, merge, tag `main`, and create the GitHub release with the two files. Submission to the community directory is no longer a pull request to `obsidian-releases`: sign in at community.obsidian.md with an Obsidian account, link GitHub and add the entry. The directory reads `manifest.json` at HEAD of the repository's default branch, then runs an automated review; later releases are picked up from new tags. See `docs/dev/specs/References.md`. Rollback: delete the release and tag, fix, and tag a new patch version.
