# Testing

- Default validation: `npm run validate` (`node scripts/build.mjs --check`, then `node --test "test/*.test.mjs"`). No dependencies to install. Name test files `test/<name>.test.mjs`.
- Automated checks cover the build only: deterministic output, committed `theme.css` up to date, no `@import` or remote `url()`, manifest shape, and WCAG AA contrast of the palette text colours and of the syntax colours on the code surface (`test/contrast.test.mjs`, parsed from `src/20-palette.css`). Rendering is not automated.
- Manual checks use `composure-test-vault/` (registered in Obsidian on the owner's machine). `npm run vault` builds and installs the theme into it.
- The Obsidian CLI (`obsidian`, app 1.15.1 on this machine) drives the running app without touching the screen. Always pass `vault=composure-test-vault`. Useful commands: `theme:set name=Composure`, `open path="Fixtures/Technical sample.md"`, `reload`, `eval code="..."` (for example to switch light and dark, toggle Reading View, or set the window size), `dev:dom`, `dev:css`, `dev:screenshot path=<absolute png>`, `dev:mobile on|off`, `dev:errors`.
- Settings open in a separate window in 1.15.1 that `dev:screenshot` does not capture; capture it with `app.setting.win.electronWindow.webContents.capturePage()` in `eval` (see the DOM notes, "App chrome"). Keyboard focus is tested with real Tab key events (`electronWindow.webContents.sendInputEvent`), not `el.focus()`.
- In `eval`: `app.changeTheme('moonstone'|'obsidian')` switches light or dark; `view.setState({...view.getState(), mode: 'preview'|'source', source: false}, {history: false})` switches Reading View or Live Preview. Fuller notes in `docs/dev/guides/Obsidian-DOM-notes.md`.
- Check each change in light and dark, Reading View and Live Preview, and each preset it touches; widths of about 390, 768 and desktop. Save screenshots as files and attach them to the ticket.
- Never test in another vault. Other vaults may be open in Obsidian at the same time; leave them alone.
- Not covered: Windows, Linux, iOS, Android, real mobile devices. Mobile emulation is not a real device; say so in evidence.
- CI: `.github/workflows/ci.yml` runs `npm run validate` on pull requests and pushes to `main`.
