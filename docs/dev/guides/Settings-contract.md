# Settings contract

`settings-contract.json` in the repository root lists every setting the theme reads: the `body` classes and the `--composure-user-*` variables. Composure Companion builds its settings page from it and sets those names (CCP-25). The theme never needs it: with nothing set, every default is in the CSS.

`test/settings-contract.test.mjs` keeps the contract and the built `theme.css` in agreement in both directions. It fails when the contract names a class or variable the theme does not use, or when the theme uses a `body.composure-*` class or a `--composure-user-*` variable the contract does not list. It also fails if a Style Settings `@settings` block returns (COM-84).

## Format

```json
{
  "theme": "Composure",
  "version": 2,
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
| `style-toggle` | `classes` (note style to class), `default` (the styles it is on for; left out when none) | One switch for each note style (`everyday`, `technical`, `editorial`, `portfolio`). Add a style's class to `body` while its switch is **not** at its default: the class switches the look on for a style that lacks it, and off for a style in `default`. The theme applies it to the notes of that style. |
| `variable-choice` | `variable`, `options` (`label`, `value`), `default` | Set `variable` on `body` to the chosen value. At the default write nothing; the theme reads it as `var(--composure-user-x, <note style value>)`. |
| `themed-colour` | `variable`, `default` (`light`, `dark`, hex) | Set `variable` to the light colour while `body` has `.theme-light` and the dark colour while it has `.theme-dark`. At the default write nothing. |
| `info` | `description` | Help text only; nothing to apply. |

A plugin applies settings only while Composure is the active theme, and removes every class and variable when it is disabled or another theme is chosen.

## Version

`version` is a whole number. Version 1 is the contract of the theme's 1.0.0 and 1.0.1. Version 2 (COM-127) adds the kind `style-toggle` and replaces the setting `composure-embed-seamless` with `composure-style-embed-seamless`, chosen per note style, and the `default` of a style toggle (COM-128, before version 2 was released).

Increase it when a change would make a plugin built against the old contract wrong: a class, variable, setting id or option value removed or renamed; a default changed; an option given a different meaning; or a new kind of setting. Adding a setting or an option, or rewording a title, label or description, keeps the number, because an older plugin then only misses the new choice.

A body class that leaves the contract keeps working in the CSS where it can, for an older plugin and for snippets; the test lists it as legacy.

Record every change in `CHANGELOG.md`, and a version increase in the decision log as well.

## Changing a setting

1. Change the CSS that acts on it, in the partial of the feature it changes.
2. Change `settings-contract.json` to match.
3. Change `docs/user/settings.md`.
4. Run `npm run validate`.
5. Tell the companion plugin: it pins a theme version of the contract and runs the same check against it.
