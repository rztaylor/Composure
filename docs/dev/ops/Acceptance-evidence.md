# Acceptance evidence

Results of walking the theme matrix in [`docs/dev/specs/Acceptance.md`](../specs/Acceptance.md) against the actual app (COM-10). The criteria stay in `Acceptance.md`; this file records what was measured, on what, and what was not tested. The companion plugin section is out of scope here. Earlier tickets' screenshots were not reused as proof: every result below was measured or captured again on the build named here.

| | |
|---|---|
| Date | 2026-12-12 |
| Theme build tested | `theme.css` of commit `afa3d5f65437de24f1abf152ea958bd6223b906b` (COM-9 head; COM-10 changes no theme CSS) |
| Obsidian | 1.15.1 (installer 1.15.1), Electron 43.8.9, Chromium 150 |
| OS | macOS 26.6.2 (build 25G83) |
| Display | 2560 × 1440 external display at scale 1 (`devicePixelRatio` 1); app window 1414 × 1145 unless stated |
| Vault | `composure-test-vault/` (fixtures in `Fixtures/`, throwaway copies in `Scratch/`) |
| Plugins present | Patchwork 1.1.0 (local build), Style Settings 1.0.9; both enabled, Style Settings with no saved values, unless stated |
| How | Obsidian CLI (`obsidian vault=composure-test-vault eval …`, `dev:mobile`, `dev:cdp`), computed styles and geometry read in the app, window captures with `webContents.capturePage()`, PDFs through Obsidian's own export code (see `.agents/facts/testing.md`) |

Result keys: **PASS** (checked and met), **PARTIAL** (checked, but part of the line is untested or a defect affects it), **FAIL**, **UNTESTED**. Screenshots are in [`docs/media/evidence/`](../../media/evidence/); each file name gives preset, mode (light or dark) and view. "Reading" is Reading View, "live-preview" Live Preview.

## Theme matrix

| # | Matrix line (abridged) | Result | Evidence |
|---|---|---|---|
| 1 | 3 presets × light/dark × Reading View/Live Preview; Source Mode usability | PASS, with parity defects D1 (fixed in COM-14), D2 (fixed in COM-15) | [Presets and views](#1-presets-modes-and-views) |
| 2 | macOS, Windows, iOS, Android, Linux | PARTIAL: macOS desktop only | [Platforms](#2-platforms) |
| 3 | Narrow split panes, wide displays, zoom and text scaling, readable line length on/off, sidebar open/closed, popouts | PARTIAL: all exercised; defect D2 at wide panes (fixed in COM-15) | [Widths, scaling, popouts](#3-widths-scaling-and-popouts) |
| 4 | H1–H6 in greyscale, wrapping headings, inline title, all modes, no duplicated titles | PASS | [Headings](#4-headings-in-greyscale) |
| 5 | Consistent proportions and spacing; no horizontal page scroll at ~320 CSS px | PARTIAL: no sideways scroll anywhere; spacing differs between views (D1, fixed in COM-14; limitation L1) | [Proportions and 320px](#5-proportions-spacing-and-320-px) |
| 6 | Contrast AA, links not colour-only, keyboard focus, selection and caret, search highlights, touch targets | PASS (touch targets in mobile emulation only) | [Accessibility](#6-contrast-focus-selection-search-touch) |
| 7 | Lists, tasks, tables, code, quotes, nested callouts, footnotes, math, Mermaid, properties, tags, embeds, links functional; images keep ratio, consistent gaps, no cropping | PASS | [Functional checks](#7-elements-remain-functional) |
| 8 | Patchwork fixture with the installed plugin; no broad selectors overriding gallery widths or spacing | PASS | [Patchwork](#8-patchwork) |
| 9 | Split panes, note switches, transclusions, theme switch, reload: no leakage; embedded-note behaviour defined | PASS | [Leakage](#9-no-style-leakage) |
| 10 | No recognised class inherits the default; explicit class overrides the default; unknown class harmless; deterministic conflicts; without optional plugins | PASS | [Classes and defaults](#10-classes-defaults-and-optional-plugins) |
| 11 | Print/PDF in each preset: light colours, no chrome, page breaks, no clipping; limits documented | PARTIAL: defect D3 (bullets, fixed in COM-16) | [Print](#11-print-and-pdf) |
| 12 | No network dependencies; no unexpected edits; responsive with long notes and many images | PASS | [Network, edits, performance](#12-network-edits-and-responsiveness) |

## 1. Presets, modes and views

Captured on the realistic fixtures `Technical runbook` (`composure-technical`), `Editorial essay` (no class, so implicit Editorial) and `Portfolio travel journal` (`composure-portfolio`), sidebars collapsed, scrolled to the top:

| Preset | Light, Reading | Light, Live Preview | Dark, Reading | Dark, Live Preview |
|---|---|---|---|---|
| Technical | [image](../../media/evidence/technical-light-reading.jpg) | [image](../../media/evidence/technical-light-live-preview.jpg) | [image](../../media/evidence/technical-dark-reading.jpg) | [image](../../media/evidence/technical-dark-live-preview.jpg) |
| Editorial | [image](../../media/evidence/editorial-light-reading.jpg) | [image](../../media/evidence/editorial-light-live-preview.jpg) | [image](../../media/evidence/editorial-dark-reading.jpg) | [image](../../media/evidence/editorial-dark-live-preview.jpg) |
| Portfolio | [image](../../media/evidence/portfolio-light-reading.jpg) | [image](../../media/evidence/portfolio-light-live-preview.jpg) | [image](../../media/evidence/portfolio-dark-reading.jpg) | [image](../../media/evidence/portfolio-dark-live-preview.jpg) |

Computed in both views (identical in Reading View and Live Preview for every value below):

| Preset | Body | Line height | Measure | H1 | H2 | H3 | H4 / H5 / H6 |
|---|---|---|---|---|---|---|---|
| Technical | 16px Composure Public Sans | 1.5 | 850px | 40px / 720, 3px rule | 32px / 700, shaded band | 26px / 680, 1px rule | 21px / 700; 17px / 650 small caps; 16px / 700 italic |
| Editorial | same | 1.65 | 764px | 40px, 1px rule | 32px, plain | 26px, 1px rule | same |
| Portfolio | same | 1.7 | 764px (images up to 1100px) | 40px, no rule | 32px, plain | plain | same |

Text colour `rgb(41, 60, 77)` on paper `rgb(245, 246, 247)` (light), `rgb(220, 227, 234)` on `rgb(32, 37, 42)` (dark).

Source Mode, one note in each mode: [light](../../media/evidence/technical-light-source-mode.jpg), [dark](../../media/evidence/technical-dark-source-mode.jpg). Front matter, `#` markers, fences and table pipes are visible in the monospace and body fonts; headings keep their size and weight without the rules and band; nothing overlaps. Usable.

Parity differences found: the first heading of a note sits lower in Live Preview (D1, fixed in COM-14), and at very wide panes the hero image differs (D2, fixed in COM-15). Paragraph gaps differ by design (L1).

## 2. Platforms

| Platform | Result |
|---|---|
| macOS 26.6.2 desktop, Obsidian 1.15.1 | Tested (everything in this file) |
| Phone and tablet layouts | Desktop mobile emulation only (`dev:mobile on`, phone layout at a 390px window); not a real device |
| Windows | UNTESTED |
| Linux | UNTESTED |
| iOS (iPhone, iPad) | UNTESTED |
| Android | UNTESTED |
| Real mobile devices of any kind | UNTESTED |
| Obsidian versions other than 1.15.1 (`minAppVersion` 1.9.0 is provisional) | UNTESTED |
| Mobile PDF export (`printToPdfMobile`) | UNTESTED |
| High-density (Retina, 2×) rendering | UNTESTED (this display is scale 1) |
| Right-to-left notes | UNTESTED |

## 3. Widths, scaling and popouts

- **Narrow split panes.** Window 640px, two vertical panes of exactly 320px, sidebars collapsed: [light](../../media/evidence/narrow-320-light.jpg) (Technical in Live Preview, Portfolio in Reading View), [dark](../../media/evidence/narrow-320-dark.jpg) (Elements technical in Reading View with tables scrolling inside themselves, Editorial in Live Preview). Titles shrink with the pane, side padding tightens, properties wrap.
- **Wide display, sidebar open, readable line length on and off.** Window 2540px with the file explorer open (pane 2240px): [on](../../media/evidence/wide-2540-rll-on-sidebar-open.jpg), [off](../../media/evidence/wide-2540-rll-off-sidebar-open.jpg). Technical: content 850px with readable line length on, 2161px with it off, in both views. Portfolio: 764px on, 2161px off. No sideways scroll in any combination. Defect D2: the Portfolio hero image is 2525px wide in Reading View but 1600px in Live Preview at this width (fixed in COM-15: 1600px in both).
- **Sidebar closed** is the default state of every other capture here.
- **Obsidian font size** (Appearance → Font size, set with `app.setBaseFontSize`): 14, 16 and 20px. Body, inline title and H1–H4 scale exactly with it in both views (20px: body 20, H1 50, H2 40, H3 32.5, H4 26.25px). The Technical measure stays 850px at every size (about 105 characters a line at 14px, 70 at 20px), because it is a fixed length; Editorial's `min(78ch, 800px)` follows the font up to its cap. [14px](../../media/evidence/font-size-14-technical-light-reading.jpg), [20px](../../media/evidence/font-size-20-technical-light-reading.jpg). Restored to the default (16px, no saved value).
- **Zoom** (Obsidian's `window:zoom-in` / `window:zoom-out` commands, the same as Cmd += / Cmd −): factor 1.2 and 0.83. CSS sizes unchanged (the whole window scales), no sideways scroll, layout intact: [120%](../../media/evidence/zoom-120-technical-light-reading.jpg), [83%](../../media/evidence/zoom-83-technical-light-reading.jpg). Reset to 100%. System-level text scaling (macOS accessibility zoom or larger text) was not tested.
- **Popout window** (`app.workspace.openPopoutLeaf()`): the popout's body carries the same theme, mode and Style Settings classes; Editorial essay there measured line height 1.65, measure 764px, 1px H1 rule, Public Sans, paper `rgb(245, 246, 247)` in both views, while the main window's Technical and Portfolio panes kept their own values. [Popout, Live Preview](../../media/evidence/popout-editorial-light-live-preview.jpg).

## 4. Headings in greyscale

`Fixtures/Headings.md` (Editorial, inline title, a wrapping H2), captured and converted to greyscale:

- [Light, Reading View](../../media/evidence/headings-greyscale-light-reading.jpg), [light, Live Preview](../../media/evidence/headings-greyscale-light-live-preview.jpg), [dark, Reading View](../../media/evidence/headings-greyscale-dark-reading.jpg), [dark, Live Preview](../../media/evidence/headings-greyscale-dark-live-preview.jpg).

All six levels are distinct without colour: size steps 40/32/26/21/17/16px, the H1 and H3 rules, H5 in tracked small capitals, H6 bold italic. The wrapping H2 keeps its line height. The Technical band and rules are distinct in greyscale too (Technical captures above). The inline title is set like H1 without a rule, so a note whose first heading is an H1 shows one ruled title; the theme generates no text (`content:` is only ever empty in `src/`), so no title is duplicated. Checked in light and dark, both views; Source Mode keeps sizes (section 1).

## 5. Proportions, spacing and 320 px

- **No horizontal page scroll at 320px.** Every one of the 26 fixture notes, in Reading View and Live Preview, scrolled from top to bottom in a 320px pane: `scrollWidth` never exceeded `clientWidth` on the Reading View or the editor scroller. Tables and Reading View code scroll inside themselves. Also none for all fixtures at 350px, and none in the spot checks at the 390px phone emulation (Editorial essay, Live Preview), at a 2240px pane (Technical and Portfolio, both views) and at zoom 83% and 120% (Technical, both views).
- **Proportions.** The heading scale is in `em` of the body and identical in both views (section 1 table).
- **Spacing between views.** Live Preview spaces paragraphs by the blank source line, so presets differ less there than in Reading View (limitation L1). The first heading of a note is placed lower in Live Preview (defect D1, fixed in COM-14).

## 6. Contrast, focus, selection, search, touch

### Contrast (palette tokens)

Generated by `node scripts/contrast-report.mjs`, which reads the same tokens and uses the same arithmetic as `test/contrast.test.mjs` (the test enforces the minimums). Regenerate this table with that command after a palette change.

#### Light mode

| Group | Foreground | Background | Ratio | Minimum | Result |
|---|---|---|---|---|---|
| Text | Body text (ink) `#293C4D` | paper `#F2F5F8` | 10.39:1 | 4.5:1 | pass |
| Text | Body text (ink) `#293C4D` | section fill `#DFE7EE` | 9.09:1 | 4.5:1 | pass |
| Text | Body text (ink) `#293C4D` | quote fill (and inline code) `#E9EEF3` | 9.74:1 | 4.5:1 | pass |
| Text | Muted text `#4F6274` | paper `#F2F5F8` | 5.76:1 | 4.5:1 | pass |
| Text | Muted text `#4F6274` | section fill `#DFE7EE` | 5.04:1 | 4.5:1 | pass |
| Text | Muted text `#4F6274` | quote fill (and inline code) `#E9EEF3` | 5.40:1 | 4.5:1 | pass |
| Text | Link `#0066BC` | paper `#F2F5F8` | 5.29:1 | 4.5:1 | pass |
| Text | Link `#0066BC` | section fill `#DFE7EE` | 4.63:1 | 4.5:1 | pass |
| Text | Link `#0066BC` | quote fill (and inline code) `#E9EEF3` | 4.96:1 | 4.5:1 | pass |
| Text | Link, hover `#004F94` | paper `#F2F5F8` | 7.54:1 | 4.5:1 | pass |
| Text | Link, hover `#004F94` | section fill `#DFE7EE` | 6.60:1 | 4.5:1 | pass |
| Text | Link, hover `#004F94` | quote fill (and inline code) `#E9EEF3` | 7.07:1 | 4.5:1 | pass |
| Text | Inline code `#C2234C` | paper `#F2F5F8` | 5.27:1 | 4.5:1 | pass |
| Text | Inline code `#C2234C` | section fill `#DFE7EE` | 4.62:1 | 4.5:1 | pass |
| Text | Inline code `#C2234C` | quote fill (and inline code) `#E9EEF3` | 4.94:1 | 4.5:1 | pass |
| Syntax | Code text (ink) `#293C4D` | code fill `#D7E1EB` | 8.58:1 | 4.5:1 | pass |
| Syntax | Comments, punctuation (muted) `#4F6274` | code fill `#D7E1EB` | 4.76:1 | 4.5:1 | pass |
| Syntax | Syntax keyword `#8B3A8F` | code fill `#D7E1EB` | 5.12:1 | 4.5:1 | pass |
| Syntax | Syntax string `#3A6B1F` | code fill `#D7E1EB` | 4.80:1 | 4.5:1 | pass |
| Syntax | Syntax function `#7A5200` | code fill `#D7E1EB` | 5.23:1 | 4.5:1 | pass |
| Syntax | Syntax value `#9C4A0B` | code fill `#D7E1EB` | 4.67:1 | 4.5:1 | pass |
| Syntax | Syntax property `#1E6470` | code fill `#D7E1EB` | 5.10:1 | 4.5:1 | pass |
| Syntax | Syntax tag `#B02A3A` | code fill `#D7E1EB` | 4.90:1 | 4.5:1 | pass |
| Callouts | Callout title (blue) `#1F62A8` | blue callout surface `#e1e9f2` | 5.08:1 | 4.5:1 | pass |
| Callouts | Callout title (teal) `#1C6670` | teal callout surface `#e1eaed` | 5.40:1 | 4.5:1 | pass |
| Callouts | Callout title (green) `#3A6B2A` | green callout surface `#e3eae8` | 5.19:1 | 4.5:1 | pass |
| Callouts | Callout title (ochre) `#7D5A00` | ochre callout surface `#e9e9e4` | 5.17:1 | 4.5:1 | pass |
| Callouts | Callout title (orange) `#A04A10` | orange callout surface `#ebe7e5` | 4.91:1 | 4.5:1 | pass |
| Callouts | Callout title (red) `#B02A3A` | red callout surface `#ede5e9` | 5.25:1 | 4.5:1 | pass |
| Callouts | Callout title (purple) `#6E46A0` | purple callout surface `#e7e7f1` | 5.61:1 | 4.5:1 | pass |
| Non-text | Focus ring `#0066BC` | paper `#F2F5F8` | 5.29:1 | 3:1 | pass |
| Non-text | Focus ring `#0066BC` | chrome `#E9EEF3` | 4.96:1 | 3:1 | pass |
| Non-text | Focus ring `#0066BC` | quote fill `#E9EEF3` | 4.96:1 | 3:1 | pass |
| Non-text | Focus ring `#0066BC` | section fill `#DFE7EE` | 4.63:1 | 3:1 | pass |
| Non-text | Focus ring `#0066BC` | form field `#FFFFFF` | 5.79:1 | 3:1 | pass |
| Non-text | Control outline `#6E7F8C` | paper `#F2F5F8` | 3.78:1 | 3:1 | pass |
| Non-text | Control outline `#6E7F8C` | chrome `#E9EEF3` | 3.54:1 | 3:1 | pass |
| Non-text | Control outline `#6E7F8C` | quote fill `#E9EEF3` | 3.54:1 | 3:1 | pass |
| Non-text | Control outline `#6E7F8C` | section fill `#DFE7EE` | 3.31:1 | 3:1 | pass |
| Non-text | Control outline `#6E7F8C` | form field `#FFFFFF` | 4.14:1 | 3:1 | pass |
| Selection | Body text (ink) `#293C4D` | default selection `#c2d9ed` | 7.82:1 | 4.5:1 | pass |
| Selection | Muted text `#4F6274` | default selection `#c2d9ed` | 4.33:1 | 3:1 | pass |
| Selection | Link `#0066BC` | default selection `#c2d9ed` | 3.98:1 | 3:1 | pass |
| Tooltip | Tooltip text (paper) `#F2F5F8` | tooltip (ink) `#293C4D` | 10.39:1 | 4.5:1 | pass |

#### Dark mode

| Group | Foreground | Background | Ratio | Minimum | Result |
|---|---|---|---|---|---|
| Text | Body text (ink) `#DCE3EA` | paper `#20252A` | 11.93:1 | 4.5:1 | pass |
| Text | Body text (ink) `#DCE3EA` | section fill `#333D46` | 8.55:1 | 4.5:1 | pass |
| Text | Body text (ink) `#DCE3EA` | quote fill (and inline code) `#293138` | 10.20:1 | 4.5:1 | pass |
| Text | Muted text `#AAB8C4` | paper `#20252A` | 7.62:1 | 4.5:1 | pass |
| Text | Muted text `#AAB8C4` | section fill `#333D46` | 5.46:1 | 4.5:1 | pass |
| Text | Muted text `#AAB8C4` | quote fill (and inline code) `#293138` | 6.51:1 | 4.5:1 | pass |
| Text | Link `#82B6E8` | paper `#20252A` | 7.21:1 | 4.5:1 | pass |
| Text | Link `#82B6E8` | section fill `#333D46` | 5.17:1 | 4.5:1 | pass |
| Text | Link `#82B6E8` | quote fill (and inline code) `#293138` | 6.16:1 | 4.5:1 | pass |
| Text | Link, hover `#A9CDF0` | paper `#20252A` | 9.33:1 | 4.5:1 | pass |
| Text | Link, hover `#A9CDF0` | section fill `#333D46` | 6.68:1 | 4.5:1 | pass |
| Text | Link, hover `#A9CDF0` | quote fill (and inline code) `#293138` | 7.97:1 | 4.5:1 | pass |
| Text | Inline code `#E8A1B2` | paper `#20252A` | 7.48:1 | 4.5:1 | pass |
| Text | Inline code `#E8A1B2` | section fill `#333D46` | 5.36:1 | 4.5:1 | pass |
| Text | Inline code `#E8A1B2` | quote fill (and inline code) `#293138` | 6.39:1 | 4.5:1 | pass |
| Syntax | Code text (ink) `#DCE3EA` | code fill `#1A1F25` | 12.80:1 | 4.5:1 | pass |
| Syntax | Comments, punctuation (muted) `#AAB8C4` | code fill `#1A1F25` | 8.18:1 | 4.5:1 | pass |
| Syntax | Syntax keyword `#D9A7E0` | code fill `#1A1F25` | 8.33:1 | 4.5:1 | pass |
| Syntax | Syntax string `#A9CF8C` | code fill `#1A1F25` | 9.47:1 | 4.5:1 | pass |
| Syntax | Syntax function `#E6C27A` | code fill `#1A1F25` | 9.76:1 | 4.5:1 | pass |
| Syntax | Syntax value `#F0AC7D` | code fill `#1A1F25` | 8.61:1 | 4.5:1 | pass |
| Syntax | Syntax property `#83CBD6` | code fill `#1A1F25` | 9.06:1 | 4.5:1 | pass |
| Syntax | Syntax tag `#F2A0AB` | code fill `#1A1F25` | 8.20:1 | 4.5:1 | pass |
| Callouts | Callout title (blue) `#82B6E8` | blue callout surface `#2a343d` | 5.92:1 | 4.5:1 | pass |
| Callouts | Callout title (teal) `#7FC8CF` | teal callout surface `#2a353b` | 6.62:1 | 4.5:1 | pass |
| Callouts | Callout title (green) `#9FCB86` | green callout surface `#2d3633` | 6.73:1 | 4.5:1 | pass |
| Callouts | Callout title (ochre) `#E2C170` | ochre callout surface `#333531` | 7.14:1 | 4.5:1 | pass |
| Callouts | Callout title (orange) `#F0A878` | orange callout surface `#353232` | 6.40:1 | 4.5:1 | pass |
| Callouts | Callout title (red) `#F29DA8` | red callout surface `#353137` | 6.18:1 | 4.5:1 | pass |
| Callouts | Callout title (purple) `#C4AEEA` | purple callout surface `#30333d` | 6.35:1 | 4.5:1 | pass |
| Non-text | Focus ring `#82B6E8` | paper `#20252A` | 7.21:1 | 3:1 | pass |
| Non-text | Focus ring `#82B6E8` | chrome `#1B2024` | 7.67:1 | 3:1 | pass |
| Non-text | Focus ring `#82B6E8` | quote fill `#293138` | 6.16:1 | 3:1 | pass |
| Non-text | Focus ring `#82B6E8` | section fill `#333D46` | 5.17:1 | 3:1 | pass |
| Non-text | Focus ring `#82B6E8` | form field `#171B1F` | 8.08:1 | 3:1 | pass |
| Non-text | Control outline `#7A8D9C` | paper `#20252A` | 4.50:1 | 3:1 | pass |
| Non-text | Control outline `#7A8D9C` | chrome `#1B2024` | 4.78:1 | 3:1 | pass |
| Non-text | Control outline `#7A8D9C` | quote fill `#293138` | 3.85:1 | 3:1 | pass |
| Non-text | Control outline `#7A8D9C` | section fill `#333D46` | 3.23:1 | 3:1 | pass |
| Non-text | Control outline `#7A8D9C` | form field `#171B1F` | 5.04:1 | 3:1 | pass |
| Selection | Body text (ink) `#DCE3EA` | default selection `#334658` | 7.52:1 | 4.5:1 | pass |
| Selection | Muted text `#AAB8C4` | default selection `#334658` | 4.80:1 | 3:1 | pass |
| Selection | Link `#82B6E8` | default selection `#334658` | 4.54:1 | 3:1 | pass |
| Tooltip | Tooltip text (paper) `#20252A` | tooltip (ink) `#DCE3EA` | 11.93:1 | 4.5:1 | pass |

### Checked in the running app

- **Rendered colours match the tokens.** Computed in Reading View: text `rgb(41, 60, 77)` / `rgb(220, 227, 234)`, paper `rgb(245, 246, 247)` / `rgb(32, 37, 42)`, links `rgb(0, 104, 192)` / `rgb(130, 182, 232)`, `--background-modifier-border-focus` `#0068C0` / `#82B6E8`, caret `#293C4D` / `#DCE3EA`.
- **Selection.** The dark accent at run time is exactly the token value. In light mode Obsidian adjusts the default accent (`hsl(207, 101%, 40.85%)` instead of `hsl(208, 100%, 38%)`), which gives a selection of about `#c4dcef`: ink 8.03:1, muted 4.38:1, links 3.96:1, all slightly above the table.
- **Links are not colour-only.** Internal links: solid underline at 55% of the link colour; unresolved: dotted underline at full opacity, in the palette's red since COM-45; external: underline plus Obsidian's arrow icon. Both modes.
- **Keyboard focus,** with real Tab key events (`webContents.sendInputEvent`; the window was not focused, so `Emulation.setFocusEmulationEnabled` was turned on through `dev:cdp` to let `:focus-visible` match): links in Reading View get a 2px solid outline in `#0068C0` / `#82B6E8` with a 2px offset ([light](../../media/evidence/focus-link-light.png), [dark](../../media/evidence/focus-link-dark.png)); the view-header buttons a 3px ring in the same colours ([light](../../media/evidence/focus-view-header-light.jpg), [dark](../../media/evidence/focus-view-header-dark.jpg)); the focused Reading View itself a ring round the pane (visible in some captures).
- **Search highlights** (in-note search for "measure" in Editorial essay): Reading View outlines both matches and the active one in the link colour; Live Preview marks the active match; counter "1 / 2". [Light and dark, both views](../../media/evidence/search-highlights-light-dark.jpg).
- **Touch targets** (mobile emulation at 390px, phone layout): editing toolbar options 40 × 44px, view-header actions 44 × 44px, Obsidian's own sizes. Not measured on a device.

## 7. Elements remain functional

On Scratch copies of `Elements technical` and `Callouts and embeds` (`Scratch/Functional elements.md`, `Scratch/Functional callouts.md`), with real mouse events at the element's centre after checking `elementFromPoint` there (so nothing drawn by the theme covers the control):

| Check | Reading View | Live Preview |
|---|---|---|
| Task checkbox click toggles `[ ]` / `[x]` in the file | PASS | PASS (editor text changed; saved on Obsidian's normal delay) |
| Fold and unfold an H2 | PASS (fold arrow click; `is-collapsed`) | PASS (`editor:toggle-fold`) |
| Fold a foldable callout ("Expanded, but foldable") | PASS (fold arrow click) | PASS |
| Nested callouts to the third level render | PASS | PASS |
| Footnote reference click scrolls to the footnote | PASS (0 → 3218px) | not tested (Live Preview shows `[^1]` as text) |
| Copy-code | PASS (hovered button copied the block's text) | PASS (language label click copied) |
| Edit a property | PASS (key renamed by typing; value edited and saved to the front matter) | not tested separately (same markup) |
| Follow an internal link | PASS (opened `Headings`) | not tested |
| Hover preview | PASS (popover with the linked note's own presentation; [image](../../media/evidence/hover-preview-light-reading.jpg)) | not tested |
| Tag click opens search | PASS (`tag:#design-test`) | not tested |
| Math (3 `mjx-container`), Mermaid (2 SVGs), note embeds (3) render | PASS | PASS |

Tables scroll inside their wrapper at 320px; links, tags and embeds are styled but keep their native elements.

Images: on `Patchwork` and `Patchwork portfolio`, no image outside a Patchwork gallery, collage or crop had a displayed aspect ratio more than 0.02 from its natural ratio, in both views, with Patchwork on and off. Gallery gaps are Patchwork's own 8px (section 8). Nothing is cropped except Patchwork's own gallery cells.

## 8. Patchwork

Patchwork 1.1.0 installed and enabled. `Fixtures/Patchwork.md` (Editorial) and `Fixtures/Patchwork portfolio.md`, both views: the gallery is Patchwork's (`.patchwork-gallery`), the collage is rendered, and the first gallery row measures 373 + 144 + 231px plus two 8px gaps = 764px (the Editorial measure) and 541 + 209 + 334px plus gaps = 1100px (the Portfolio canvas), identical in Reading View and Live Preview. The theme's only Patchwork selectors (checked in `src/`): galleries and collages are exempt from the image height limit, image-paragraph rules exclude `.patchwork-float` and `.patchwork-center`, Portfolio gives galleries and collages the canvas width, and the callout title gap skips the collage. No rule sets widths, gaps or spacing inside a Patchwork block. [Enabled](../../media/evidence/patchwork-portfolio-light-reading-enabled.jpg).

**Patchwork disabled** (`app.plugins.disablePlugin('patchwork')`, then enabled again): the same notes show plain stacked images at the measure or canvas, no sideways scroll, ratios kept. [Disabled](../../media/evidence/patchwork-portfolio-light-reading-disabled.jpg).

## 9. No style leakage

Values per pane: line height, measure, H1 rule width, H2 band.

| Scenario | Result |
|---|---|
| Vertical split, Technical runbook \| Portfolio travel journal, both views | Technical 1.5 / 850px / 3px / band; Portfolio 1.7 / 764px / 0px / none. [Image](../../media/evidence/split-technical-reading-portfolio-live-light.jpg) (Technical in Reading View, Portfolio in Live Preview) |
| Switch notes in both panes (Editorial \| Technical, then Portfolio \| Editorial) | Each pane took its new note's values at once; the other pane unchanged |
| Transclusions (`Embeds across presets`, Technical host) | Three embeds (a note whose own classes resolve to Portfolio, a section of an unclassed note, a Technical section): every embedded paragraph line height 1.5, embedded H1 3px rule, embedded H2 band, in both views. Embeds take the host's presentation as documented. [Image](../../media/evidence/embeds-host-technical-light-reading.jpg) |
| Theme switch Composure → default → Composure | Default: paper white, system font, H2 23.4px, no band. Back: paper `rgb(245, 246, 247)`, Public Sans, H2 32px with band, H1 3px rule, same as before |
| App reload (`obsidian reload`) with a Technical \| Portfolio split | Both panes restored with their own values; theme Composure, light |
| Popout window | Section 3 |

## 10. Classes, defaults and optional plugins

| Note (classes) | No default set | Default Technical (Style Settings) | Default Portfolio |
|---|---|---|---|
| `Editorial essay` (none) | Editorial (1.65, 764px, 1px H1 rule) | Technical (1.5, 850px, 3px, band) | Portfolio (1.7, no rules) |
| `Default sample` (`unrelated-example`) | Editorial | Technical | Portfolio |
| `Preset unknown class` (`unrelated-example`, `composure-unknown`, `Composure-Technical`) | Editorial | Technical | Portfolio |
| `Editorial sample` (`composure-editorial`) | Editorial | **Editorial** | **Editorial** |
| `Technical sample` (`composure-technical`) | Technical | Technical | **Technical** |
| `Portfolio sample` (`composure-portfolio`) | Portfolio | **Portfolio** | Portfolio |
| `Preset conflict` (all three plus `unrelated-example`) | Portfolio (1.7, no rules), every time | not repeated | not repeated |

Every value identical in Reading View and Live Preview. A recognised class never followed the vault default; unknown and wrongly cased classes are harmless and fall to the default. The default was cleared afterwards (`settings` `{}`).

**Without Style Settings:** with the plugin disabled, body carried no `composure-*` or `css-settings-manager` class, and the three realistic fixtures in both views had identical line height, measure, rules, band, font, text colour, link colour, H2 size, weight and padding to the plugin-enabled state; re-enabled afterwards with identical values again. **Without Patchwork:** section 8.

## 11. Print and PDF

Exported from **dark mode** through Obsidian's export code (A4, default margins, scale 100, file name not included), rendered with `pdftoppm`:

| Note | Pages | Pages shown |
|---|---|---|
| Technical runbook | 2 | [p1](../../media/evidence/pdf-technical-from-dark-p1.jpg), [p2](../../media/evidence/pdf-technical-from-dark-p2.jpg) |
| Editorial essay | 2 | [p1](../../media/evidence/pdf-editorial-from-dark-p1.jpg) |
| Portfolio travel journal | 7 | [p1](../../media/evidence/pdf-portfolio-from-dark-p1.jpg) |
| Elements technical | 5 | (checked for bullets) |

White paper and the light ink in every export, no app chrome, properties not printed, presets kept (Technical H1 rule and H2 band, Editorial rules, Portfolio plain headings and italic standfirst). Page 2 of the runbook starts with a wrapped H2 band and its text; no heading was left at the foot of a page in the 16 pages looked at; code wrapped, nothing clipped; portrait photographs moved whole to the next page. In `Elements technical` the eight-column table (tall rows, because its narrow columns wrap and break words) moved whole to page 3 and left the lower half of page 2 empty, and its words break mid-word: both are the export limits already in the README. Fonts embedded (Public Sans). Defect D3: list bullets in the Technical PDF are round, while they are square on screen (fixed in COM-16). Export limits are in the README (Printing and PDF).

## 12. Network, edits and responsiveness

- **Network.** `theme.css` has no `@import`; its only `url()`s are the two embedded `data:font/woff2` fonts; the only `http(s)` strings are the licence and project URLs in comments. `npm run validate` (`test/build.test.mjs`, "the theme loads nothing from the network") passes.
- **No unexpected edits.** After the walk-through `git status` shows no change under `composure-test-vault/` outside ignored paths: the fixtures were never edited (functional clicks used Scratch copies). The Font size test wrote `baseFontSize` into the ignored `appearance.json`; it was removed again.
- **Responsiveness** with `Scratch/Long note.md` (generated, 3,206 lines: 110 sections of headings, a list with a task, a table, a code block, a callout and, in the first 60 sections, a photograph from the fixtures; `composure-portfolio`), three runs each, window 1414 × 1145:

| Theme | View | Open to first paint (median) | Scroll, 150 frames at 120px per frame | Frames over 50ms |
|---|---|---|---|---|
| Composure | Reading View | 23ms | median 7.0ms, p95 10.4ms, max 12ms | 0 |
| Default | Reading View | 19ms | median 6.9ms, p95 10.0ms, max 11ms | 0 |
| Composure | Live Preview | 38ms | median 6.9ms, p95 10.6ms, max 25ms | 0 |
| Default | Live Preview | 39ms | median 6.9ms, p95 11.0ms, max 24ms | 0 |

"Open to first paint" is from `leaf.openFile` to two animation frames later (Obsidian renders lazily); scrolling sets `scrollTop` once per animation frame. Rough figures from one machine; they show no meaningful difference between Composure and the default theme, not an absolute claim.

## Companion plugin

Composure Companion 0.1.0 (prototype, `plugin/`; then named Composure Presets, id `composure-presets`, renamed in COM-43), build of branch `COM-12-plugin-menu`, Obsidian 1.15.1 on macOS 26.6.2, Composure theme, light unless stated, window 1414 × 1145. Menus were driven with Obsidian's own menus (`nativeMenus` off; macOS uses native menus by default, not captured). Every case used a note in `Scratch/plugin/` and compared the file before and after from the shell (`diff`, modification times). Unit tests: 119 (`cd plugin && npm test`).

| # | `Acceptance.md` line (abridged) | Result | Facts |
|---|---|---|---|
| P1 | Choose each style from a Markdown view; only owned cssclasses change; unrelated classes and properties survive | PASS (with the serializer disclosure) | Header action → Technical on a note with `[wide-tables, composure-editorial, Composure-Portfolio]`, eight other properties and a legacy `cssclass`: the list became `[wide-tables, composure-technical, Composure-Portfolio]`; every other key and value and the key order survived, `cssclass` untouched. Obsidian's serializer also reformatted the frontmatter (comments removed, quotes dropped, flow lists to block lists, `1.0` → `1`, `0x1F` → `31`, `007` → `7`, `>` block to one line), listed in `plugin/README.md`. Each of the four choices exercised from the header action, the file menu and the commands. [Before](../../media/evidence/plugin-before-default-light-reading.jpg), [menu](../../media/evidence/plugin-view-action-menu-light.jpg), [after: Technical](../../media/evidence/plugin-after-technical-light-reading.jpg), [dark, Live Preview](../../media/evidence/plugin-view-action-menu-dark-live-preview.jpg), [file menu](../../media/evidence/plugin-file-menu-light.jpg), [commands](../../media/evidence/plugin-command-palette-light.jpg) |
| P2 | Explicit Editorial overrides a Technical global default; Use default removes owned classes only | PASS | Style Settings default set to Technical: an unclassed note's menu ticked "Use default (Technical)", paragraph line height 24px; choosing Editorial wrote `[composure-editorial]`, line height 26.4px; Use default (Technical) removed the property (and the empty frontmatter), 24px again. Use default on `[keep-me, composure-technical]` left `[keep-me]`; on `[composure-portfolio, a, composure-editorial]` left `[a]` (unit test). Style Settings reset afterwards |
| P3 | No-op, missing or empty properties, legacy scalar, unknown classes, several recognised classes, malformed YAML, unsupported types handled safely | PASS | Reselecting Technical on `[composure-technical]` and on the text value `composure-technical`: notice "Already Technical; nothing changed", file and modification time unchanged. No frontmatter + Editorial: frontmatter created with `cssclasses: [composure-editorial]`. Empty `cssclasses:` + Use default: unchanged; + Portfolio: `[composure-portfolio]`. Text value `wide-tables composure-technical` (which 1.15.1 does not apply at all): menu line "Obsidian ignores several classes in one text value; choosing writes a list", Portfolio wrote `[wide-tables, composure-portfolio]`. Legacy `cssclass: composure-portfolio` kept on every write. Conflict `[composure-editorial, mine, composure-portfolio]`: menu line "Several Composure classes: Portfolio is in effect", Portfolio ticked; Technical repaired it to `[composure-technical, mine]`. `cssclasses: 3` and a map: notice with the reason, file unchanged. Unparsable YAML: notice "This note's properties (YAML) can't be read…", file unchanged. [Conflict](../../media/evidence/plugin-conflict-light-reading.jpg), [refusal](../../media/evidence/plugin-refusal-notice-light.jpg) |
| P4 | Note switch while the menu is open, concurrent panes, rename or delete, external metadata change, sync arrival, failed write, unload and reload; never the wrong file; no duplicate actions | PARTIAL: sync arrival untested | Menu opened on note A, note B made active, Portfolio chosen: A changed, B byte-identical. Same note in two panes: one modify event, both panes' wrappers carried the new class. Renamed between opening the menu and choosing: the renamed file was written, the old path did not reappear. Deleted (to the vault trash) in between: notice "The note was deleted or is no longer in the vault…", no file recreated. File rewritten externally while the menu was open (`added-meanwhile` added): the write kept it. Read-only file: notice with `EACCES`, file unchanged. Disable: 0 actions, 0 commands, no file-menu items; re-enable after three cycles: exactly one action per Markdown view (4 views; new tabs and splits too); lazily loaded tabs after a restart got one when activated; image views none. Sync arrival was only simulated by external writes |
| P5 | Keyboard and menu access, mobile command access, accessible labels and feedback, theme not installed or inactive, no writes at startup or when opening a note | PARTIAL: mobile emulation only; screen readers untested | The header action is a `<button>` labelled "Presentation"; Enter opened the menu, arrow keys moved through it, Escape closed it and returned focus to the button (real key events). Mobile emulation: the five commands present, the action (36 × 32px) in the header, the menu opened from it ([image](../../media/evidence/plugin-mobile-emulation-menu.jpg), tablet-width window). Default theme active: the menu said "Use default" and Portfolio still wrote correctly. Modification times of all 82 notes identical across a reload with four tabs open and five more notes opened. Every choice gives a notice |
| P6 | Unit tests for normalisation and conflict priority; integration test of `processFrontMatter` and YAML formatting; serializer limits documented | PARTIAL: the integration checks are manual | 119 unit tests (parsing, describe, plan, apply, menu state, messages). `processFrontMatter` behaviour checked in the app: it rewrites the file even when nothing changes, a throwing callback writes nothing, invalid YAML throws `YAMLParseError`; the serializer's changes are listed in `plugin/README.md`. Not automated (needs a running Obsidian) |

## Defects found

Found in COM-10 (the measurements in Actual are from that walk, on the theme of `afa3d5f`) and fixed in later tickets, as the Status column records. A fix is measured again with the same method; the after image is linked there.

| Id | Title | Reproduce | Expected | Actual (measured) | Evidence | Severity | Status |
|---|---|---|---|---|---|---|---|
| D1 | The first heading of a note sits lower in Live Preview than in Reading View | Any preset, light or dark: open a note whose body starts with a heading, compare the views | Same gap between the properties (or inline title) and the first heading | Gap from the properties hairline to the H1 glyphs: Reading View 31px in all presets; Live Preview 61px (Technical runbook), 70px (Editorial essay), 81px (Portfolio travel journal). Without front matter (`Headings`) Live Preview is 14px lower. Cause seen in the DOM: with front matter, the first child of `.cm-content` is a zero-height element, so the theme's `.cm-line.HyperMD-header:first-child` rule never matches and the heading gets the full section gap | [image](../../media/evidence/defect-first-heading-gap-portfolio-light.jpg) | Medium (visible at the top of most notes; parity) | **Fixed in COM-14.** The first heading after the hidden front matter widget (and a heading on the very first line) gets no space above it in Live Preview, as in Reading View. Gap from the hairline to the top of the H1 text box, Reading View / Live Preview: before 31 / 64, 31 / 74, 31 / 85px (Technical runbook, Editorial essay, Portfolio travel journal) and 19 / 34px (`Headings`, no front matter); after 31 / 32px in all three presets, light and dark, and 19 / 20px for `Headings`. CodeMirror's height map equals the DOM heights; caret, click mapping, selection and folding on the first heading unchanged. [After](../../media/evidence/fixed-first-heading-gap-portfolio-light.jpg) |
| D2 | Portfolio hero image differs between views in wide panes | Window 2540px, sidebars collapsed, readable line length on, `Portfolio travel journal` (`![[…|hero]]`, natural size 1600 × 533) | Same size in both views | Reading View: 2525 × 841px, scaled up past its natural size, from x = 0. Live Preview: 1600 × 533px centred at x = 463. At 1414px both are the pane width | [image](../../media/evidence/defect-hero-wide-reading-vs-live.jpg) | Low to medium (only panes wider than the photo; upscaling softens it) | **Fixed in COM-15.** Both views fill the pane up to the image's natural width and never enlarge it; narrower than the pane it is centred. Measured, image x / width / height in Reading View and Live Preview: window 2540px 463 / 1600 / 533 in both (before: Reading View 0 / 2525 / 841); 1800px 93 / 1600 / 533 in both; 1414px 0 / 1399 / 466 in both (unchanged). Same in Technical, Editorial and an unclassed note under the Style Settings Portfolio default; space above and below the hero 60px in both views; no sideways scroll; CodeMirror's height map equals the DOM height of the hero line. [After](../../media/evidence/fixed-hero-wide-reading-vs-live.jpg) |
| D3 | List bullets are round in the Technical PDF, square on screen | Export `Elements technical` (or any Technical note with a bullet list) to PDF, light or dark | Square bullets as in Reading View | Round bullets in the PDF | [image](../../media/evidence/defect-pdf-technical-round-bullets.png) | Low | **Fixed in COM-16.** The export has no `.list-bullet` spans (the bullets are the browser's own `disc` markers, at every level), so the screen's bullet radius never reached them. Technical now sets `list-style-type: square` on bullet items in print through a preset token. Rendered at 300 dpi: `Elements technical` prints square markers at all three levels (about 4.8px, the screen bullet's size); `Elements` and `Elements portfolio` page 1 renders are pixel-identical before and after (round); an unclassed note under the Style Settings Technical default prints square, as its screen bullets are; task items unchanged. [After](../../media/evidence/fixed-pdf-technical-square-bullets.png) |
| D4 | On a phone, the code block's language label touches the end of the first code line in Live Preview | Mobile emulation, 390px window, light, Live Preview, `Technical runbook` (`sh` block) | Label clear of the code | Label box x 300–346, y 376–404; first code line's text reaches x 334 at y 393–409, so they overlap by 34 × 11px. **Identical in the default theme** (label 300–345, text to 335): Obsidian's layout; the theme could add room | [Composure](../../media/evidence/defect-phone-code-label-composure.png), [default theme](../../media/evidence/defect-phone-code-label-default-theme.png) | Low (native) | **Fixed in COM-17.** On a pane of 600px or less (the Markdown leaf, a named size container) the opening fence line of a Live Preview code block is made as tall as the label needs (21 → 37px on the emulated phone, 21 → 36px in a 560px desktop window), so the label sits above the first code line whatever its length. Mobile emulation, 390px, light: label y 399–426, first code line's text now starts at y 432 (before 416), no overlap; the same with a `JavaScript` label in Editorial and Portfolio, and in dark. Unchanged (measured before and after): Reading View at 390px (block 328 × 81, copy button) and desktop at 1414px in both views (fence line 21px, label 44 × 26, block 850 × 66); a 640px window (pane over 600px) keeps 21px. CodeMirror's height map equals the DOM heights with and without the caret in the block; caret, click mapping and selection in the first code line work; the fence line keeps its height while editing (Obsidian removes the label then), so nothing jumps. Mobile emulation, not a real device. [Before and after](../../media/evidence/fixed-phone-code-label-composure.png) |

## Known limitations (not defects)

- **L1. Paragraph gaps in Live Preview are blank source lines** (decision log, COM-3 and COM-4). Measured gap between two paragraphs: Reading View 10px (Technical), 14px (Editorial), 16px (Portfolio); Live Preview 24px, 26px and 27px (one body line). Live Preview is therefore looser than Reading View in every preset, and the presets differ by 3px there instead of 6px. As documented, not worse.
- The Technical measure is a fixed 850px (specification), so the characters per line change with Obsidian's Font size (section 3). Editorial and Portfolio follow the font up to their cap.
- Hover previews show the linked note's own presentation at the full title size (H1 40px inside a popover about 450px wide), because they sit outside a Markdown leaf (decision log, COM-7).

## How to repeat

`.agents/facts/testing.md` and `docs/dev/guides/Obsidian-DOM-notes.md` describe driving the app. The contrast tables come from `node scripts/contrast-report.mjs`.
