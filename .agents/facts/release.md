# Release

- Maturity: unreleased; working version `0.1.0`. Policy in `docs/dev/ops/release-governance.md`.
- Versioning: semver. Git tag equals `manifest.json` `version` exactly, no `v` prefix. Keep `package.json` `version` equal to it.
- Minimum Obsidian: `minAppVersion` in `manifest.json` is provisional (`1.9.0`) until testing settles it. Developed against 1.15.1.
- Release assets: `theme.css`, `manifest.json`, attached to a GitHub release named after the tag. `screenshot.png` (512 × 288) in the root for the directory listing: exists since COM-10 (Technical and Portfolio side by side, light, Obsidian 1.15.1); retake it from the app when the look changes. README screenshots in `docs/media/`.
- Changelog: `CHANGELOG.md`; the release notes for a version are its changelog section.
- Validation before tagging: `npm run validate` and the acceptance matrix in `docs/dev/specs/Acceptance.md` with evidence from actual Obsidian, recorded in `docs/dev/ops/Acceptance-evidence.md` (last full walk: COM-10, theme of `afa3d5f`, macOS only). Re-walk the affected lines after theme changes.
- Blockers: owner approval of font, spacing and H2 treatment; name recheck; no private references or unlicensed assets; untested platforms named.
- Hosted release workflow: none yet. Manual release and rollback steps are in the governance document.
- Not used: checksums, signing, SBOM, attestation (revisit with the release workflow).
- The companion plugin (`plugin/`) is versioned and released separately from the theme: its own `plugin/manifest.json`, `plugin/package.json` and `plugin/versions.json`, starting at `0.1.0`; never released yet. Plugin id `composure-presets` and name "Composure Presets" are provisional (an id cannot change after directory submission). `minAppVersion` `1.4.4` (`FileManager.processFrontMatter`); tested on 1.15.1 only. Release assets would be `main.js` and `manifest.json`. Whether it moves to its own repository is undecided.
