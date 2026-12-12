# Composure

**One theme. Many forms.** Considered typography and adaptable document layouts for [Obsidian](https://obsidian.md).

Composure is a document-first theme. The same theme makes an engineering runbook, a personal essay and a photography-rich travel journal look professionally published. Hierarchy comes from type, weight, whitespace, rules and tonal shading rather than differently coloured headings.

> **Status: in development.** Not yet released or submitted to the community theme directory.

## Three presentations, chosen per note

Add one class to a note's `cssclasses` property. Notes without one use Editorial.

```yaml
---
cssclasses:
  - composure-technical
---
```

| Class | For |
|---|---|
| `composure-technical` | Runbooks, specifications, meeting and reference notes |
| `composure-editorial` | Essays, journals, general knowledge (the default) |
| `composure-portfolio` | Travel and photo journals, galleries, visual notes |

The presentation only changes how a note looks. It never changes the note's content.

## Install (development)

```bash
npm run vault
```

This builds `theme.css` and copies it into `composure-test-vault/.obsidian/themes/Composure/`. To try it in another vault, copy `theme.css` and `manifest.json` into `<vault>/.obsidian/themes/Composure/` and pick Composure under Settings → Appearance.

## Documentation

- [Specification](docs/dev/specs/Specification.md): product and visual intent.
- [Implementation architecture](docs/dev/specs/Implementation-architecture.md): build, persistence contract, optional plugin.
- [Acceptance criteria](docs/dev/specs/Acceptance.md) and [references](docs/dev/specs/References.md).
- [Decisions](docs/dev/decisions.md) and the [changelog](CHANGELOG.md).
- Design prototype: open `docs/dev/design/mockups/preview.html` in a browser. It illustrates the design; it is not a screenshot of the theme.

## Licence

[MIT](LICENSE). Embedded fonts, where present, keep their own licences, noted in `theme.css` and the decision log.
