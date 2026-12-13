# Planning

- Flashheart project: Composure, ticket key `COM`. Features, bugs, tech debt and follow-ups live on the board. Workstreams: `theme-mvp` and `companion-plugin`. Plugin work after the split (COM-39) is on its own board, Composure Companion, key `CCP`.
- Implementation plans: `docs/dev/plans/<ticket-id>-short-kebab-title.md`, only for complex changes (several partials with a new user-visible behaviour, or a release change). Delete the plan when its ticket closes.
- Decision log: `docs/dev/decisions.md`.
- Direction: the Direction section of `.agents/facts/product.md`.
- Ticket conventions: every theme ticket's review carries screenshots from actual Obsidian naming app version, mode (light or dark), view (Reading or Live Preview) and preset. Tags in use: `theme`, `plugin`, `a11y`, `docs`, `release`.
- CI and machines without the board: skip board steps; the pull request description names the ticket id.
