# Settings contract

`settings-contract.json` in the repository root lists every setting the theme reads: the `body` classes and the `--composure-user-*` variables. Composure Companion builds its settings page from it and sets those names (CCP-25). The theme never needs it: with nothing set, every default is in the CSS.

`test/settings-contract.test.mjs` keeps the contract and the built `theme.css` in agreement in both directions. It fails when the contract names a class or variable the theme does not use, or when the theme uses a `body.composure-*` class or a `--composure-user-*` variable the contract does not list. Until COM-84 removes the Style Settings block, `test/style-settings.test.mjs` also checks that the block offers exactly what the contract lists.

## Format

```json
{
  "theme": "Composure",
  "version": 1,
  "sections": [
    { "id": "composure-section-…", "title": "…", "settings": [ … ] }
  ]
}
```

Sections and settings are in display order. Every setting has an `id` (stable; the plugin stores values under it), a `title`, a `kind` and usually a `description`. The kinds:

| Kind | Fields | How a plugin applies it |
|---|---|---|
| `choice` | `options` (`label`, `value`), `default` | Add the chosen option's `value` as a class on `body`. At the default add nothing: a default class is either unused or sits beside plain `body` in the same rule (tested), so it changes nothing. |
| `toggle` | `class`, `default` (always `false`) | Add `class` to `body` while on. |
| `variable-choice` | `variable`, `options` (`label`, `value`), `default` | Set `variable` on `body` to the chosen value. At the default write nothing; the theme reads it as `var(--composure-user-x, <note style value>)`. |
| `themed-colour` | `variable`, `default` (`light`, `dark`, hex) | Set `variable` to the light colour while `body` has `.theme-light` and the dark colour while it has `.theme-dark`. At the default write nothing. |
| `info` | `description` | Help text only; nothing to apply. |

A plugin applies settings only while Composure is the active theme, and removes every class and variable when it is disabled or another theme is chosen.

## Version

`version` is a whole number. Version 1 is the contract the theme's 1.0.0 ships with; until 1.0.0 it changes freely, because nothing has been released.

After 1.0.0, increase it when a change would make a plugin built against the old contract wrong: a class, variable, setting id or option value removed or renamed; a default changed; or an option given a different meaning. Adding a setting or an option, or rewording a title, label or description, keeps the number, because an older plugin then only misses the new choice. Record every change in `CHANGELOG.md`, and a version increase in the decision log as well.

## Changing a setting

1. Change the CSS that acts on it, in the partial of the feature it changes.
2. Change `settings-contract.json` to match (and, until COM-84, the `@settings` block in `src/95-style-settings.css`).
3. Change `docs/user/settings.md`.
4. Run `npm run validate`.
5. Tell the companion plugin: it pins a theme version of the contract and runs the same check against it.
