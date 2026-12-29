# Acceptance criteria and verification

Results against this matrix, with versions, measurements and screenshots: [`docs/dev/ops/Acceptance-evidence.md`](../ops/Acceptance-evidence.md).

Record actual version, OS/device, mode, preset and screenshot for each test. Do not mark pass based on HTML preview.

## Theme matrix
- [ ] Everyday and the 3 presets × light/dark × Reading View/Live Preview; also Source Mode usability.
- [ ] macOS and Windows desktop, iOS and Android mobile (real devices where available), Linux if supported; note unavailable platforms as untested.
- [ ] Narrow split panes, wide displays, zoom/text scaling, native readable line length on/off, sidebar open/closed, popouts if available.
- [ ] H1–H6 recognisable in greyscale, including wrapping headings and inline filename title. Check all modes and no duplicated titles introduced.
- [ ] Consistent body/heading proportions and spacing; no horizontal page scroll at ~320 CSS px. Tables/code may scroll locally.
- [ ] Text contrast AA, links not colour-only, visible keyboard focus, selection/caret and search highlights, mobile touch targets; use contrast checker and actual screenshots.
- [ ] Lists, tasks, tables, code, quotes, nested callouts, footnotes, math, Mermaid, properties, tags, embeds and links remain functional. Images preserve ratio; gallery gaps consistent; no unwanted cropping.
- [ ] Patchwork collage/layout fixture uses actual installed plugin output; no broad selectors overriding gallery widths or spacing.
- [ ] Two notes of different styles in split panes, note switches, transclusions, theme switch and reload; no style leakage. Define embedded-note style behaviour after observing native class scope.
- [ ] No recognised class shows Everyday; each explicit class overrides default; unknown class harmless; deterministic conflict resolution. Test with unrelated CSS classes and without optional plugins.
- [ ] Print/PDF export in Everyday and each preset, light colours and no UI chrome, page breaks and no clipped content. Document export limits.
- [ ] No network dependencies; no unexpected edits; native app remains responsive with long notes and many images.

## Companion plugin
- [ ] Choose each style from a Markdown view and confirm only owned cssclasses changed; unrelated classes/properties survive.
- [ ] Choosing Everyday removes owned style classes only, so the note becomes Everyday; with another default note style (COM-126) it writes `composure-everyday` instead.
- [ ] No-op/reselect, missing or empty properties, legacy scalar, unknown classes, multiple recognised classes, malformed YAML or unsupported types handled safely.
- [ ] Note switch while menu open, concurrent panes, rename/delete, externally changed metadata, sync arrival, failed write, unload/reload. Never write wrong file; no duplicate actions.
- [ ] Keyboard/menu and mobile command access, accessible labels and feedback, theme not installed/active handled gracefully. No writes at startup or when opening a note.
- [ ] Every setting in the theme's settings contract can be changed on the plugin's settings page and applies at once; a setting at its default adds nothing to `body`; another theme or disabling the plugin removes everything it added.
- [ ] Unit-test normalisation and conflict priority; integration-test processFrontMatter behaviour and YAML formatting; document any serializer limitations.

## Release checklist
- [ ] Review all visuals against original references and design brief; obtain approval for font, spacing and H2 treatment before locking defaults.
- [ ] Licence choice, asset attribution, no private reference images or unlicensed assets in public repository.
- [ ] Recheck theme name availability; validate manifests and minimum version, attach correct release assets, user install/readme instructions and screenshots of Everyday and all three styles.
- [ ] Record outstanding defects and untested platforms. No claim of production readiness without in-app tests.
