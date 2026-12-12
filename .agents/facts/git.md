# Git

- Remote: `origin` at https://github.com/rztaylor/Composure (public). Default branch `main`.
- Change work on a feature branch named for the ticket, for example `COM-4-note-presets`; open a pull request. Start the PR title with the ticket id.
- Pull requests are stacked while earlier ones are unmerged: base each branch on the previous ticket's branch and set the PR base to that branch. Never merge or approve PRs; the owner does.
- `gh` is approved for pushing branches and opening or updating pull requests on `rztaylor/Composure` (owner, 2026-12-12).
- Commits are focused on one coherent change. Stage the rebuilt `theme.css`, docs, facts and changelog updates with the change they explain.
- Never commit: `docs/dev/design/references/`, `node_modules`, the test vault's `workspace*.json`, `appearance.json` and `app.json` (Obsidian rewrites them), installed `themes/` and `plugins/`, downloaded working files in `.cache/`.
