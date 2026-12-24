# Acceptance evidence

Results of walking the theme matrix in [`docs/dev/specs/Acceptance.md`](../specs/Acceptance.md) against the actual app. This file records the latest walk (COM-108, 2026-12-22, after the note styles were redesigned as Everyday, Technical, Editorial and Portfolio) and replaces the walk of 2026-12-16 (COM-36), whose measurements described the earlier looks; the criteria stay in `Acceptance.md`. Every result below was measured or captured again on the build named here; earlier screenshots were not reused, except those of the defects D1 to D6, kept as their record.

| | |
|---|---|
| Date | 2026-12-22 |
| Theme build tested | `theme.css` of commit `69019063a69c804d32eab970a54d460c2d9b6e9c` (`main` after COM-118), installed with `npm run vault` |
| Obsidian | 1.15.1, Electron 43.8.9, Chromium 150.0.7871.250 |
| OS | macOS 26.6.2 (build 25G83) |
| Display | 2560 × 1440 at scale 1 (`devicePixelRatio` 1), 165 Hz; app window 1414 × 1000 unless stated. Captures are taken at two pixels per point through the DevTools protocol and downscaled |
| Vault | `composure-test-vault/` (fixtures in `Fixtures/`, throwaway copies in `Scratch/com108/`, deleted afterwards) |
| Plugins present | Patchwork 1.1.2, Dataview 0.5.68, Composure Companion 0.1.0. The companion was disabled during the walk, so its header buttons do not appear and nothing is set on `body`; theme settings were put on `body` by hand, as the companion would (`scripts/theme-settings.mjs`). Style Settings is not installed |
| How | Obsidian CLI through `scripts/run.mjs` (`eval`, `dev:mobile`, `dev:cdp`), computed styles and geometry read in the app, real mouse and key events through `webContents.sendInputEvent`, PDFs through Obsidian's own export code (see `.agents/facts/testing.md`) |
| `npm run validate` | Pass: `theme.css is up to date`, 666 tests, 0 failures |

Result keys: **PASS** (checked and met), **PARTIAL** (checked, but part of the line is untested or a defect affects it), **FAIL**, **UNTESTED**. Screenshots are in [`docs/media/evidence/`](../../media/evidence/); each file name gives note style, mode (light or dark) and view. "Reading" is Reading View, "live-preview" Live Preview.

## Theme matrix

| # | Matrix line (abridged) | Result | Evidence |
|---|---|---|---|
| 1 | Everyday and the 3 note styles × light/dark × Reading View/Live Preview; Source Mode usability | PASS (paragraph gaps differ by design, L1) | [Note styles, modes and views](#1-note-styles-modes-and-views) |
| 2 | macOS, Windows, iOS, Android, Linux | PARTIAL: macOS desktop only; the rest UNTESTED (COM-34 Windows, COM-114 Linux, COM-115 Android; iOS will not be tested) | [Platforms](#2-platforms) |
| 3 | Narrow split panes, wide displays, zoom and text scaling, readable line length on/off, sidebar open/closed, popouts | PASS (system-level text scaling not tested) | [Widths, scaling, popouts](#3-widths-scaling-and-popouts) |
| 4 | H1–H6 in greyscale, wrapping headings, inline title, all modes, no duplicated titles | PASS | [Headings](#4-headings-in-greyscale) |
| 5 | Consistent proportions and spacing; no horizontal page scroll at ~320 CSS px | PASS: none at 320px on 56 notes in both views | [Proportions and 320px](#5-proportions-spacing-and-320-px) |
| 6 | Contrast AA, links not colour-only, keyboard focus, selection and caret, search highlights, touch targets | PASS (touch targets in mobile emulation only) | [Accessibility](#6-contrast-focus-selection-search-touch) |
| 7 | Lists, tasks, tables, code, quotes, nested callouts, footnotes, math, Mermaid, properties, tags, embeds, links functional; images keep ratio, consistent gaps, no cropping | PARTIAL: everything checked works; editing a property by typing, Dataview tables and some Live Preview clicks were not repeated | [Functional checks](#7-elements-remain-functional) |
| 8 | Patchwork fixture with the installed plugin; no broad selectors overriding gallery widths or spacing | PASS | [Patchwork](#8-patchwork) |
| 9 | Split panes, note switches, transclusions, theme switch, reload: no leakage; embedded-note behaviour defined | PASS | [Leakage](#9-no-style-leakage) |
| 10 | No recognised class shows Everyday; explicit class wins; unknown class harmless; deterministic conflicts; without optional plugins | PASS | [Classes and optional plugins](#10-classes-and-optional-plugins) |
| 11 | Print/PDF in Everyday and each note style: light colours, no chrome, page breaks, no clipping; limits documented | PASS after the fix for D7 (COM-120; a no-wrap table was cut at the page edge). A Bases view prints its own toolbar, as in the default theme (documented) | [Print](#11-print-and-pdf) |
| 12 | No network dependencies; no unexpected edits; responsive with long notes and many images | PASS | [Network, edits, performance](#12-network-edits-and-responsiveness) |

## 1. Note styles, modes and views

Captured on `Weekend jobs` (no class: Everyday), `Technical runbook`, `Editorial essay` and `Portfolio travel journal`, sidebars collapsed, Properties folded, scrolled to the top, Slate palette:

| Note style | Light, Reading | Light, Live Preview | Dark, Reading | Dark, Live Preview |
|---|---|---|---|---|
| Everyday | [image](../../media/evidence/everyday-light-reading.jpg) | [image](../../media/evidence/everyday-light-live-preview.jpg) | [image](../../media/evidence/everyday-dark-reading.jpg) | [image](../../media/evidence/everyday-dark-live-preview.jpg) |
| Technical | [image](../../media/evidence/technical-light-reading.jpg) | [image](../../media/evidence/technical-light-live-preview.jpg) | [image](../../media/evidence/technical-dark-reading.jpg) | [image](../../media/evidence/technical-dark-live-preview.jpg) |
| Editorial | [image](../../media/evidence/editorial-light-reading.jpg) | [image](../../media/evidence/editorial-light-live-preview.jpg) | [image](../../media/evidence/editorial-dark-reading.jpg) | [image](../../media/evidence/editorial-dark-live-preview.jpg) |
| Portfolio | [image](../../media/evidence/portfolio-light-reading.jpg) | [image](../../media/evidence/portfolio-light-live-preview.jpg) | [image](../../media/evidence/portfolio-dark-reading.jpg) | [image](../../media/evidence/portfolio-dark-live-preview.jpg) |

Computed on copies of `Headings` in each style (size in px / weight, at Obsidian's default 16px), identical in Reading View and Live Preview, and in light and dark, for every value below:

| | Everyday | Technical | Editorial | Portfolio |
|---|---|---|---|---|
| Body | 16 Inter, line height 1.55 | 16 Inter, 1.5 | 16 Inter, 1.65 | 17 Composure Serif, 1.7 |
| Opening paragraph | as body | as body | 20 serif, centred, muted ink, 1.5 | 19.1 serif, centred, 1.7 |
| Text column (no width class) | 725px | 1050px (Wider) | 680px | 580px |
| Inline title | 26 / 720 Inter | 30 / 760 Public Sans | 48 / 400 serif, centred, short rule | 42.5 / 400 serif italic, centred |
| H1 | 26 / 720 | 30 / 760 Public Sans | 48 / 400 serif, centred, short rule | 42.5 / 400 serif italic, centred |
| H2 | 20 / 700 | 22 / 740, 2px rule above | 28 / 400 serif | 18.1 / 400 serif capitals, tracked, centred |
| H3 | 17 / 700 | 18 / 720 | 13 / 700 Inter capitals, tracked | 19.1 / 400 serif italic, centred |
| H4 | 16 / 700 | 16 / 700 | 21 / 700 serif | 17 / 700 serif |
| H5 | 17 / 650 small capitals | 17 / 650 small capitals | 17 / 650 serif small capitals | 18.1 / 650 serif small capitals |
| H6 | 16 / 700 italic | 16 / 700 italic | 16 / 700 serif italic | 17 / 700 serif italic |

- **Fonts.** The first family in each computed stack after Obsidian's own `"??"` placeholder is Inter, `Composure Public Sans` or `Composure Serif` as above; the PDF exports (section 11) embed exactly these: Inter, Composure Public Sans (Technical headings), Composure Serif (Editorial and Portfolio), Menlo (code).
- **Colours** (Slate): text `rgb(41, 60, 77)` on paper `#F2F5F8` (light), `rgb(220, 227, 234)` on `#20252A` (dark); Editorial's opening paragraph in the muted ink `rgb(79, 98, 116)` / `rgb(170, 184, 196)`.
- **Rules in Live Preview** (Technical's rule above H2, Editorial's short rules) are painted on the editor line as a background image, so their computed styles differ from Reading View; the captures above and in section 4 show the same rule in both views.
- **Source Mode**, Technical runbook: [light](../../media/evidence/technical-light-source-mode.jpg), [dark](../../media/evidence/technical-dark-source-mode.jpg). Front matter, `#` markers, fences and table pipes show; headings keep their sizes (30 / 22px) without rules; no sideways scroll. Usable.
- **Parity.** No differences found beyond paragraph spacing (L1).

### Palettes

Set on `body` as the companion does (`composure-palette-light-*` / `-dark-*`). Each palette was measured on all four styles in both views and both modes (48 states with Slate): line height, text column and H1 size were the same as with Slate in every state, so a palette changes colours only.

| Palette | Mode | Paper | Ink | Panels (`--background-secondary`) | Capture |
|---|---|---|---|---|---|
| Slate | light / dark | `#F2F5F8` / `#20252A` | `rgb(41, 60, 77)` / `rgb(220, 227, 234)` | `#E9EEF3` / `#1B2024` | section 1 |
| Graphite | light | `#F5F5F5` | `rgb(31, 31, 31)` | `#EEEEEE` | [Technical, Reading](../../media/evidence/palette-graphite-technical-light-reading.jpg) |
| Graphite | dark | `#1E1E1E` | `rgb(226, 226, 226)` | `#181818` | [Portfolio, Live Preview](../../media/evidence/palette-graphite-portfolio-dark-live-preview.jpg) |
| Flexoki | light | `#FFFCF0` | `rgb(16, 15, 15)` | `#F2F0E5` | [Editorial, Live Preview](../../media/evidence/palette-flexoki-editorial-light-live-preview.jpg) |
| Flexoki | dark | `#100F0F` | `rgb(206, 205, 195)` | `#1C1B1A` | [Everyday, Reading](../../media/evidence/palette-flexoki-everyday-dark-reading.jpg) |

Contrast of every palette is in section 6.

### Background contrast

`composure-chrome-light-*` and `-dark-*`, file explorer open, Editorial essay in Reading View, window 1300 × 800.

| Option | Note paper | Tab bar, title bar and panels | Capture |
|---|---|---|---|
| Light, Default | `#F2F5F8` | `#E9EEF3` | section 1 |
| Light, Low contrast | `#F2F5F8` | `#F2F5F8` (one surface) | [image](../../media/evidence/chrome-low-editorial-light-reading.jpg) |
| Light, Raised | `#F2F5F8` | `#DFE7EE` (a step darker) | [image](../../media/evidence/chrome-raised-editorial-light-reading.jpg) |
| Dark, Default | `#20252A` | `#1B2024` | section 1 |
| Dark, Low contrast | `#20252A` | `#20252A` | [image](../../media/evidence/chrome-low-editorial-dark-reading.jpg) |
| Dark, True black | `#000000` | `#000000` | [image](../../media/evidence/chrome-true-black-editorial-dark-reading.jpg) |

## 2. Platforms

| Platform | Result |
|---|---|
| macOS 26.6.2 desktop, Obsidian 1.15.1 | Tested (everything in this file) |
| Display density | This walk ran on a scale-1 display; the walk of 2026-12-16 ran at scale 2 |
| Phone and tablet layouts | Desktop mobile emulation only (`dev:mobile on`; phone layout at a 390px window, tablet layout at 768px); not a real device |
| Windows | UNTESTED (COM-34) |
| Linux | UNTESTED (COM-114) |
| Android | UNTESTED (COM-115) |
| iOS (iPhone, iPad) | UNTESTED; will not be tested, for lack of hardware |
| Real mobile devices of any kind | UNTESTED |
| Obsidian 1.16.2 | Compared with 1.15.1, not walked: see "Obsidian 1.16.2 (COM-122)" below |
| Obsidian versions other than 1.15.1 and 1.16.2 (`minAppVersion` 1.4.5 comes from research) | UNTESTED |
| Mobile PDF export (`printToPdfMobile`) | UNTESTED |
| Right-to-left notes, screen readers | UNTESTED |

## 3. Widths, scaling and popouts

- **Narrow split panes.** Window 640px, two vertical panes of exactly 320px, sidebars collapsed: [light](../../media/evidence/narrow-320-light.jpg) (Technical runbook in Live Preview, Portfolio travel journal in Reading View), [dark](../../media/evidence/narrow-320-dark.jpg) (Weekend jobs in Reading View, Editorial essay in Live Preview). Side padding tightens, titles wrap, Editorial's title shrinks with the pane (47.6px at a 628px pane, 48px at full width). Every note at 320px: section 5.
- **Window widths.** 768px desktop window, six notes covering every style, both views: no sideways scroll. Tablet layout in mobile emulation at 768px, four notes, both views: none. Phone layout at 390px: section 6.
- **Wide display, sidebar open.** Window 2540px with the file explorer open (pane about 2240px), one note of each style, both views: no sideways scroll; columns as in the table below.
- **Hero image**, `Portfolio travel journal`, natural width 1024px: x / width / height 751 / 1024 / 381 at a 2540px window, 381 / 1024 / 381 at 1800px, 188 / 1024 / 381 at 1414px, identical in Reading View and Live Preview; never enlarged, centred.
- **Note widths** (`composure-standard`, `-wide`, `-full`), window 1800px, sidebars collapsed, both views; text column / left edge in the pane:

| Width | Everyday | Technical | Editorial | Portfolio |
|---|---|---|---|---|
| none | 725 / 530px | 1050 / 368px (Technical opens Wider) | 680 / 553px | 580 / 603px |
| `composure-standard` | 725 / 530px | 725 / 530px | 680 / 553px | 580 / 603px |
| `composure-wide` | 1050 / 368px | 1050 / 368px | 1050 / 368px | 1050 / 368px |
| `composure-full` | 1721 / 32px | 1721 / 32px | 1721 / 32px | 1721 / 32px |

  Identical in Reading View and Live Preview. Several width classes on one note: Standard + Wider + Full gave Full, Standard + Wider + an unknown `composure-unknown-width` gave Wider. With readable line length off every note filled the pane (1721px), whatever its style or width class.
- **Text width setting** (`--composure-user-width-scale`), both views, no width class: 0.9 gives 652 / 945 / 612 / 522px (Everyday / Technical / Editorial / Portfolio); 1.15 gives 833 / 1208 / 782 / 667px; 1.3 gives 942 / 1365 / 884 / 754px. Full width stays 1721px at every value.
- **Line spacing setting** (`--composure-user-line-spacing`), both views: −0.1 gives 1.45 / 1.4 / 1.55 / 1.6; +0.1 gives 1.65 / 1.6 / 1.75 / 1.8; +0.2 gives 1.75 / 1.7 / 1.85 / 1.9: each style's own line height plus the setting.
- **Obsidian font size** (`app.setBaseFontSize`), 14 and 20px. Body, inline title and headings scale with it in both views: at 14px the body, title, H2 and H3 are 14 / 22.75 / 17.5 / 14.9px in Everyday, 14 / 26.25 / 19.25 / 15.75px in Technical, 14 / 42 / 24.5 / 11.4px in Editorial and 14.9 / 37.2 / 15.8 / 16.7px in Portfolio; at 20px, 20 / 32.5 / 25 / 21.25px, 20 / 37.5 / 27.5 / 22.5px, 20 / 60 / 35 / 16.25px and 21.25 / 53.1 / 22.6 / 23.9px. The Standard column follows the font up to its cap: Everyday 636px at 14px and 760px at 20px, Editorial 601 and 680px, Portfolio 513 and 580px. [20px, Technical](../../media/evidence/font-size-20-technical-light-reading.jpg). Restored to the default (no saved value).
- **Zoom** (Obsidian's `window:zoom-in` / `window:zoom-out` commands): factors 1.095 and 0.913. CSS sizes unchanged (columns 724 / 1050 / 680 / 580px), no sideways scroll in either view. Reset to 100%. System-level text scaling was not tested.
- **Popout window** (`app.workspace.openPopoutLeaf()`): its body carries the theme and mode classes; Editorial essay there measured line height 1.65, column 680px, a 48px serif title and paper `rgb(242, 245, 248)` in both views, while the main window's Technical runbook kept 1.5, 1050px and a 30px title before, during and after.

## 4. Headings in greyscale

Copies of `Fixtures/Headings.md` in each style (inline title, a wrapping H1 and H2), captured and converted to greyscale:

| Note style | Light, Reading View | Dark, Live Preview |
|---|---|---|
| Everyday | [image](../../media/evidence/headings-greyscale-everyday-light-reading.jpg) | [image](../../media/evidence/headings-greyscale-everyday-dark-live-preview.jpg) |
| Technical | [image](../../media/evidence/headings-greyscale-technical-light-reading.jpg) | [image](../../media/evidence/headings-greyscale-technical-dark-live-preview.jpg) |
| Editorial | [image](../../media/evidence/headings-greyscale-editorial-light-reading.jpg) | [image](../../media/evidence/headings-greyscale-editorial-dark-live-preview.jpg) |
| Portfolio | [image](../../media/evidence/headings-greyscale-portfolio-light-reading.jpg) | [image](../../media/evidence/headings-greyscale-portfolio-dark-live-preview.jpg) |

All six levels are distinct without colour in every style, by size, weight, face, capitals, italics, alignment and rules (the table in section 1); identical in both modes and views. Where two levels share a size they differ in another way: Everyday's H3 (17px bold) and H5 (17px small capitals, tracked); Portfolio's H2 (capitals) and H5 (small capitals). In Everyday the inline title and an H1 are the same 26px bold, by design. Wrapping headings keep their line height, and Technical's rule sits above the first line only. The page has one `h1` and the theme generates no text, so no title is duplicated.

**Page title: Quiet** (`composure-title-quiet`), all four styles, both views: 17px / 500 Inter in the muted ink `rgb(79, 98, 116)`, at the start of the line (18.1px in Portfolio, whose text is larger). [Editorial](../../media/evidence/title-quiet-editorial-light-reading.jpg). The Ruled title option and the heading treatment settings of the earlier walk no longer exist (COM-113).

## 5. Proportions, spacing and 320 px

- **No horizontal page scroll at 320px.** All 56 notes in `Fixtures/`, `Demo/`, `Showcase/` and `Start.md`, in Reading View and Live Preview, scrolled from top to bottom in a 320px pane (window 640px, two panes): `scrollWidth` never exceeded `clientWidth` on the Reading View or the editor scroller. Tables and Reading View code scroll inside themselves. Also none in the 768px window, at the 2540px window, at either zoom, and at the 390px phone emulation (nine notes covering every style, tables, callouts, images and a Bases embed, both views, both modes).
- **Proportions.** The heading scale is in `em` of the body and identical in both views (section 1); it follows Obsidian's font size (section 3).
- **Spacing between views.** Live Preview spaces paragraphs by the blank source line, so it is looser than Reading View in every note style (L1; visible in each pair of captures in section 1).

## 6. Contrast, focus, selection, search, touch

### Contrast (palette tokens)

Generated by `node scripts/contrast-report.mjs` on this build, which reads the same tokens and uses the same arithmetic as `test/contrast.test.mjs` (the test enforces the minimums). Every palette, both modes: no failures. Regenerate these tables with that command after a palette change.

#### Slate palette

##### Light mode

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

##### Dark mode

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

#### Graphite palette

##### Light mode

| Group | Foreground | Background | Ratio | Minimum | Result |
|---|---|---|---|---|---|
| Text | Body text (ink) `#1F1F1F` | paper `#F5F5F5` | 15.12:1 | 4.5:1 | pass |
| Text | Body text (ink) `#1F1F1F` | section fill `#E6E6E6` | 13.21:1 | 4.5:1 | pass |
| Text | Body text (ink) `#1F1F1F` | quote fill (and inline code) `#EEEEEE` | 14.21:1 | 4.5:1 | pass |
| Text | Muted text `#5C5C5C` | paper `#F5F5F5` | 6.13:1 | 4.5:1 | pass |
| Text | Muted text `#5C5C5C` | section fill `#E6E6E6` | 5.36:1 | 4.5:1 | pass |
| Text | Muted text `#5C5C5C` | quote fill (and inline code) `#EEEEEE` | 5.76:1 | 4.5:1 | pass |
| Text | Link `#005FB3` | paper `#F5F5F5` | 5.86:1 | 4.5:1 | pass |
| Text | Link `#005FB3` | section fill `#E6E6E6` | 5.12:1 | 4.5:1 | pass |
| Text | Link `#005FB3` | quote fill (and inline code) `#EEEEEE` | 5.51:1 | 4.5:1 | pass |
| Text | Link, hover `#00478A` | paper `#F5F5F5` | 8.49:1 | 4.5:1 | pass |
| Text | Link, hover `#00478A` | section fill `#E6E6E6` | 7.42:1 | 4.5:1 | pass |
| Text | Link, hover `#00478A` | quote fill (and inline code) `#EEEEEE` | 7.98:1 | 4.5:1 | pass |
| Text | Inline code `#B8224A` | paper `#F5F5F5` | 5.72:1 | 4.5:1 | pass |
| Text | Inline code `#B8224A` | section fill `#E6E6E6` | 5.00:1 | 4.5:1 | pass |
| Text | Inline code `#B8224A` | quote fill (and inline code) `#EEEEEE` | 5.38:1 | 4.5:1 | pass |
| Syntax | Code text (ink) `#1F1F1F` | code fill `#E3E3E3` | 12.84:1 | 4.5:1 | pass |
| Syntax | Comments, punctuation (muted) `#5C5C5C` | code fill `#E3E3E3` | 5.21:1 | 4.5:1 | pass |
| Syntax | Syntax keyword `#8B3A8F` | code fill `#E3E3E3` | 5.28:1 | 4.5:1 | pass |
| Syntax | Syntax string `#3A6B1F` | code fill `#E3E3E3` | 4.95:1 | 4.5:1 | pass |
| Syntax | Syntax function `#7A5200` | code fill `#E3E3E3` | 5.39:1 | 4.5:1 | pass |
| Syntax | Syntax value `#9C4A0B` | code fill `#E3E3E3` | 4.82:1 | 4.5:1 | pass |
| Syntax | Syntax property `#1E6470` | code fill `#E3E3E3` | 5.26:1 | 4.5:1 | pass |
| Syntax | Syntax tag `#B02A3A` | code fill `#E3E3E3` | 5.05:1 | 4.5:1 | pass |
| Callouts | Callout title (blue) `#1F62A8` | blue callout surface `#e4e9ef` | 5.10:1 | 4.5:1 | pass |
| Callouts | Callout title (teal) `#1C6670` | teal callout surface `#e4eaea` | 5.42:1 | 4.5:1 | pass |
| Callouts | Callout title (green) `#3A6B2A` | green callout surface `#e6eae5` | 5.21:1 | 4.5:1 | pass |
| Callouts | Callout title (ochre) `#7D5A00` | ochre callout surface `#ebe9e1` | 5.18:1 | 4.5:1 | pass |
| Callouts | Callout title (orange) `#A04A10` | orange callout surface `#eee7e3` | 4.93:1 | 4.5:1 | pass |
| Callouts | Callout title (red) `#B02A3A` | red callout surface `#efe5e6` | 5.26:1 | 4.5:1 | pass |
| Callouts | Callout title (purple) `#6E46A0` | purple callout surface `#eae7ee` | 5.63:1 | 4.5:1 | pass |
| Non-text | Focus ring `#005FB3` | paper `#F5F5F5` | 5.86:1 | 3:1 | pass |
| Non-text | Focus ring `#005FB3` | chrome `#EEEEEE` | 5.51:1 | 3:1 | pass |
| Non-text | Focus ring `#005FB3` | quote fill `#EEEEEE` | 5.51:1 | 3:1 | pass |
| Non-text | Focus ring `#005FB3` | section fill `#E6E6E6` | 5.12:1 | 3:1 | pass |
| Non-text | Focus ring `#005FB3` | form field `#FFFFFF` | 6.39:1 | 3:1 | pass |
| Non-text | Control outline `#767676` | paper `#F5F5F5` | 4.17:1 | 3:1 | pass |
| Non-text | Control outline `#767676` | chrome `#EEEEEE` | 3.91:1 | 3:1 | pass |
| Non-text | Control outline `#767676` | quote fill `#EEEEEE` | 3.91:1 | 3:1 | pass |
| Non-text | Control outline `#767676` | section fill `#E6E6E6` | 3.64:1 | 3:1 | pass |
| Non-text | Control outline `#767676` | form field `#FFFFFF` | 4.54:1 | 3:1 | pass |
| Selection | Body text (ink) `#1F1F1F` | default selection `#c4d9eb` | 11.36:1 | 4.5:1 | pass |
| Selection | Muted text `#5C5C5C` | default selection `#c4d9eb` | 4.61:1 | 3:1 | pass |
| Selection | Link `#005FB3` | default selection `#c4d9eb` | 4.40:1 | 3:1 | pass |
| Tooltip | Tooltip text (paper) `#F5F5F5` | tooltip (ink) `#1F1F1F` | 15.12:1 | 4.5:1 | pass |

##### Dark mode

| Group | Foreground | Background | Ratio | Minimum | Result |
|---|---|---|---|---|---|
| Text | Body text (ink) `#E2E2E2` | paper `#1E1E1E` | 12.87:1 | 4.5:1 | pass |
| Text | Body text (ink) `#E2E2E2` | section fill `#383838` | 9.05:1 | 4.5:1 | pass |
| Text | Body text (ink) `#E2E2E2` | quote fill (and inline code) `#2A2A2A` | 11.08:1 | 4.5:1 | pass |
| Text | Muted text `#ADADAD` | paper `#1E1E1E` | 7.43:1 | 4.5:1 | pass |
| Text | Muted text `#ADADAD` | section fill `#383838` | 5.23:1 | 4.5:1 | pass |
| Text | Muted text `#ADADAD` | quote fill (and inline code) `#2A2A2A` | 6.40:1 | 4.5:1 | pass |
| Text | Link `#8AB8E6` | paper `#1E1E1E` | 8.00:1 | 4.5:1 | pass |
| Text | Link `#8AB8E6` | section fill `#383838` | 5.63:1 | 4.5:1 | pass |
| Text | Link `#8AB8E6` | quote fill (and inline code) `#2A2A2A` | 6.89:1 | 4.5:1 | pass |
| Text | Link, hover `#B0D0F0` | paper `#1E1E1E` | 10.42:1 | 4.5:1 | pass |
| Text | Link, hover `#B0D0F0` | section fill `#383838` | 7.33:1 | 4.5:1 | pass |
| Text | Link, hover `#B0D0F0` | quote fill (and inline code) `#2A2A2A` | 8.97:1 | 4.5:1 | pass |
| Text | Inline code `#E8A1B2` | paper `#1E1E1E` | 8.08:1 | 4.5:1 | pass |
| Text | Inline code `#E8A1B2` | section fill `#383838` | 5.68:1 | 4.5:1 | pass |
| Text | Inline code `#E8A1B2` | quote fill (and inline code) `#2A2A2A` | 6.95:1 | 4.5:1 | pass |
| Syntax | Code text (ink) `#E2E2E2` | code fill `#171717` | 13.84:1 | 4.5:1 | pass |
| Syntax | Comments, punctuation (muted) `#ADADAD` | code fill `#171717` | 7.99:1 | 4.5:1 | pass |
| Syntax | Syntax keyword `#D9A7E0` | code fill `#171717` | 9.01:1 | 4.5:1 | pass |
| Syntax | Syntax string `#A9CF8C` | code fill `#171717` | 10.24:1 | 4.5:1 | pass |
| Syntax | Syntax function `#E6C27A` | code fill `#171717` | 10.55:1 | 4.5:1 | pass |
| Syntax | Syntax value `#F0AC7D` | code fill `#171717` | 9.31:1 | 4.5:1 | pass |
| Syntax | Syntax property `#83CBD6` | code fill `#171717` | 9.80:1 | 4.5:1 | pass |
| Syntax | Syntax tag `#F2A0AB` | code fill `#171717` | 8.87:1 | 4.5:1 | pass |
| Callouts | Callout title (blue) `#82B6E8` | blue callout surface `#282d32` | 6.49:1 | 4.5:1 | pass |
| Callouts | Callout title (teal) `#7FC8CF` | teal callout surface `#282f30` | 7.19:1 | 4.5:1 | pass |
| Callouts | Callout title (green) `#9FCB86` | green callout surface `#2b2f28` | 7.38:1 | 4.5:1 | pass |
| Callouts | Callout title (ochre) `#E2C170` | ochre callout surface `#322e26` | 7.78:1 | 4.5:1 | pass |
| Callouts | Callout title (orange) `#F0A878` | orange callout surface `#332c27` | 6.91:1 | 4.5:1 | pass |
| Callouts | Callout title (red) `#F29DA8` | red callout surface `#332b2c` | 6.67:1 | 4.5:1 | pass |
| Callouts | Callout title (purple) `#C4AEEA` | purple callout surface `#2f2c32` | 6.93:1 | 4.5:1 | pass |
| Non-text | Focus ring `#8AB8E6` | paper `#1E1E1E` | 8.00:1 | 3:1 | pass |
| Non-text | Focus ring `#8AB8E6` | chrome `#181818` | 8.52:1 | 3:1 | pass |
| Non-text | Focus ring `#8AB8E6` | quote fill `#2A2A2A` | 6.89:1 | 3:1 | pass |
| Non-text | Focus ring `#8AB8E6` | section fill `#383838` | 5.63:1 | 3:1 | pass |
| Non-text | Focus ring `#8AB8E6` | form field `#141414` | 8.84:1 | 3:1 | pass |
| Non-text | Control outline `#8A8A8A` | paper `#1E1E1E` | 4.83:1 | 3:1 | pass |
| Non-text | Control outline `#8A8A8A` | chrome `#181818` | 5.14:1 | 3:1 | pass |
| Non-text | Control outline `#8A8A8A` | quote fill `#2A2A2A` | 4.16:1 | 3:1 | pass |
| Non-text | Control outline `#8A8A8A` | section fill `#383838` | 3.40:1 | 3:1 | pass |
| Non-text | Control outline `#8A8A8A` | form field `#141414` | 5.34:1 | 3:1 | pass |
| Selection | Body text (ink) `#E2E2E2` | default selection `#32414f` | 8.09:1 | 4.5:1 | pass |
| Selection | Muted text `#ADADAD` | default selection `#32414f` | 4.67:1 | 3:1 | pass |
| Selection | Link `#8AB8E6` | default selection `#32414f` | 5.03:1 | 3:1 | pass |
| Tooltip | Tooltip text (paper) `#1E1E1E` | tooltip (ink) `#E2E2E2` | 12.87:1 | 4.5:1 | pass |

#### Flexoki palette

##### Light mode

| Group | Foreground | Background | Ratio | Minimum | Result |
|---|---|---|---|---|---|
| Text | Body text (ink) `#100F0F` | paper `#FFFCF0` | 18.62:1 | 4.5:1 | pass |
| Text | Body text (ink) `#100F0F` | section fill `#E6E4D9` | 15.00:1 | 4.5:1 | pass |
| Text | Body text (ink) `#100F0F` | quote fill (and inline code) `#F2F0E5` | 16.74:1 | 4.5:1 | pass |
| Text | Muted text `#65645F` | paper `#FFFCF0` | 5.77:1 | 4.5:1 | pass |
| Text | Muted text `#65645F` | section fill `#E6E4D9` | 4.65:1 | 4.5:1 | pass |
| Text | Muted text `#65645F` | quote fill (and inline code) `#F2F0E5` | 5.19:1 | 4.5:1 | pass |
| Text | Link `#205EA6` | paper `#FFFCF0` | 6.36:1 | 4.5:1 | pass |
| Text | Link `#205EA6` | section fill `#E6E4D9` | 5.12:1 | 4.5:1 | pass |
| Text | Link `#205EA6` | quote fill (and inline code) `#F2F0E5` | 5.72:1 | 4.5:1 | pass |
| Text | Link, hover `#1C4A80` | paper `#FFFCF0` | 8.73:1 | 4.5:1 | pass |
| Text | Link, hover `#1C4A80` | section fill `#E6E4D9` | 7.03:1 | 4.5:1 | pass |
| Text | Link, hover `#1C4A80` | quote fill (and inline code) `#F2F0E5` | 7.85:1 | 4.5:1 | pass |
| Text | Inline code `#AF3029` | paper `#FFFCF0` | 6.23:1 | 4.5:1 | pass |
| Text | Inline code `#AF3029` | section fill `#E6E4D9` | 5.02:1 | 4.5:1 | pass |
| Text | Inline code `#AF3029` | quote fill (and inline code) `#F2F0E5` | 5.61:1 | 4.5:1 | pass |
| Syntax | Code text (ink) `#100F0F` | code fill `#F2F0E5` | 16.74:1 | 4.5:1 | pass |
| Syntax | Comments, punctuation (muted) `#65645F` | code fill `#F2F0E5` | 5.19:1 | 4.5:1 | pass |
| Syntax | Syntax keyword `#5C750B` | code fill `#F2F0E5` | 4.59:1 | 4.5:1 | pass |
| Syntax | Syntax string `#1F7771` | code fill `#F2F0E5` | 4.67:1 | 4.5:1 | pass |
| Syntax | Syntax function `#B04C15` | code fill `#F2F0E5` | 4.72:1 | 4.5:1 | pass |
| Syntax | Syntax value `#5E409D` | code fill `#F2F0E5` | 6.81:1 | 4.5:1 | pass |
| Syntax | Syntax property `#205EA6` | code fill `#F2F0E5` | 5.72:1 | 4.5:1 | pass |
| Syntax | Syntax tag `#A02F6F` | code fill `#F2F0E5` | 5.87:1 | 4.5:1 | pass |
| Callouts | Callout title (blue) `#205EA6` | blue callout surface `#edefea` | 5.64:1 | 4.5:1 | pass |
| Callouts | Callout title (teal) `#207973` | teal callout surface `#edf2e6` | 4.56:1 | 4.5:1 | pass |
| Callouts | Callout title (green) `#5C750B` | green callout surface `#f2f1de` | 4.60:1 | 4.5:1 | pass |
| Callouts | Callout title (ochre) `#866701` | ochre callout surface `#f5f0dd` | 4.65:1 | 4.5:1 | pass |
| Callouts | Callout title (orange) `#B04C15` | orange callout surface `#f9eede` | 4.71:1 | 4.5:1 | pass |
| Callouts | Callout title (red) `#AF3029` | red callout surface `#f9ece0` | 5.52:1 | 4.5:1 | pass |
| Callouts | Callout title (purple) `#5E409D` | purple callout surface `#f2ede9` | 6.70:1 | 4.5:1 | pass |
| Non-text | Focus ring `#205EA6` | paper `#FFFCF0` | 6.36:1 | 3:1 | pass |
| Non-text | Focus ring `#205EA6` | chrome `#F2F0E5` | 5.72:1 | 3:1 | pass |
| Non-text | Focus ring `#205EA6` | quote fill `#F2F0E5` | 5.72:1 | 3:1 | pass |
| Non-text | Focus ring `#205EA6` | section fill `#E6E4D9` | 5.12:1 | 3:1 | pass |
| Non-text | Focus ring `#205EA6` | form field `#FFFFFF` | 6.54:1 | 3:1 | pass |
| Non-text | Control outline `#6F6E69` | paper `#FFFCF0` | 4.97:1 | 3:1 | pass |
| Non-text | Control outline `#6F6E69` | chrome `#F2F0E5` | 4.47:1 | 3:1 | pass |
| Non-text | Control outline `#6F6E69` | quote fill `#F2F0E5` | 4.47:1 | 3:1 | pass |
| Non-text | Control outline `#6F6E69` | section fill `#E6E4D9` | 4.01:1 | 3:1 | pass |
| Non-text | Control outline `#6F6E69` | form field `#FFFFFF` | 5.11:1 | 3:1 | pass |
| Selection | Body text (ink) `#100F0F` | default selection `#d2dde1` | 13.83:1 | 4.5:1 | pass |
| Selection | Muted text `#65645F` | default selection `#d2dde1` | 4.28:1 | 3:1 | pass |
| Selection | Link `#205EA6` | default selection `#d2dde1` | 4.72:1 | 3:1 | pass |
| Tooltip | Tooltip text (paper) `#FFFCF0` | tooltip (ink) `#100F0F` | 18.62:1 | 4.5:1 | pass |

##### Dark mode

| Group | Foreground | Background | Ratio | Minimum | Result |
|---|---|---|---|---|---|
| Text | Body text (ink) `#CECDC3` | paper `#100F0F` | 11.98:1 | 4.5:1 | pass |
| Text | Body text (ink) `#CECDC3` | section fill `#282726` | 9.33:1 | 4.5:1 | pass |
| Text | Body text (ink) `#CECDC3` | quote fill (and inline code) `#1C1B1A` | 10.77:1 | 4.5:1 | pass |
| Text | Muted text `#918F8B` | paper `#100F0F` | 5.93:1 | 4.5:1 | pass |
| Text | Muted text `#918F8B` | section fill `#282726` | 4.62:1 | 4.5:1 | pass |
| Text | Muted text `#918F8B` | quote fill (and inline code) `#1C1B1A` | 5.33:1 | 4.5:1 | pass |
| Text | Link `#5C93C5` | paper `#100F0F` | 5.86:1 | 4.5:1 | pass |
| Text | Link `#5C93C5` | section fill `#282726` | 4.57:1 | 4.5:1 | pass |
| Text | Link `#5C93C5` | quote fill (and inline code) `#1C1B1A` | 5.27:1 | 4.5:1 | pass |
| Text | Link, hover `#72A3CB` | paper `#100F0F` | 7.12:1 | 4.5:1 | pass |
| Text | Link, hover `#72A3CB` | section fill `#282726` | 5.55:1 | 4.5:1 | pass |
| Text | Link, hover `#72A3CB` | quote fill (and inline code) `#1C1B1A` | 6.40:1 | 4.5:1 | pass |
| Text | Inline code `#DC6F66` | paper `#100F0F` | 5.93:1 | 4.5:1 | pass |
| Text | Inline code `#DC6F66` | section fill `#282726` | 4.62:1 | 4.5:1 | pass |
| Text | Inline code `#DC6F66` | quote fill (and inline code) `#1C1B1A` | 5.33:1 | 4.5:1 | pass |
| Syntax | Code text (ink) `#CECDC3` | code fill `#1C1B1A` | 10.77:1 | 4.5:1 | pass |
| Syntax | Comments, punctuation (muted) `#918F8B` | code fill `#1C1B1A` | 5.33:1 | 4.5:1 | pass |
| Syntax | Syntax keyword `#879A39` | code fill `#1C1B1A` | 5.50:1 | 4.5:1 | pass |
| Syntax | Syntax string `#3AA99F` | code fill `#1C1B1A` | 6.02:1 | 4.5:1 | pass |
| Syntax | Syntax function `#DA702C` | code fill `#1C1B1A` | 5.19:1 | 4.5:1 | pass |
| Syntax | Syntax value `#8B7EC8` | code fill `#1C1B1A` | 4.85:1 | 4.5:1 | pass |
| Syntax | Syntax property `#4B89C0` | code fill `#1C1B1A` | 4.62:1 | 4.5:1 | pass |
| Syntax | Syntax tag `#CE5D97` | code fill `#1C1B1A` | 4.62:1 | 4.5:1 | pass |
| Callouts | Callout title (blue) `#4B89C0` | blue callout surface `#161b21` | 4.65:1 | 4.5:1 | pass |
| Callouts | Callout title (teal) `#3AA99F` | teal callout surface `#141e1d` | 5.96:1 | 4.5:1 | pass |
| Callouts | Callout title (green) `#879A39` | green callout surface `#1c1d13` | 5.44:1 | 4.5:1 | pass |
| Callouts | Callout title (ochre) `#D0A215` | ochre callout surface `#231e10` | 7.01:1 | 4.5:1 | pass |
| Callouts | Callout title (orange) `#DA702C` | orange callout surface `#241912` | 5.18:1 | 4.5:1 | pass |
| Callouts | Callout title (red) `#D65D54` | red callout surface `#241716` | 4.59:1 | 4.5:1 | pass |
| Callouts | Callout title (purple) `#8B7EC8` | purple callout surface `#1c1a22` | 4.85:1 | 4.5:1 | pass |
| Non-text | Focus ring `#4385BE` | paper `#100F0F` | 4.86:1 | 3:1 | pass |
| Non-text | Focus ring `#4385BE` | chrome `#1C1B1A` | 4.37:1 | 3:1 | pass |
| Non-text | Focus ring `#4385BE` | quote fill `#1C1B1A` | 4.37:1 | 3:1 | pass |
| Non-text | Focus ring `#4385BE` | section fill `#282726` | 3.79:1 | 3:1 | pass |
| Non-text | Focus ring `#4385BE` | form field `#100F0F` | 4.86:1 | 3:1 | pass |
| Non-text | Control outline `#878580` | paper `#100F0F` | 5.19:1 | 3:1 | pass |
| Non-text | Control outline `#878580` | chrome `#1C1B1A` | 4.67:1 | 3:1 | pass |
| Non-text | Control outline `#878580` | quote fill `#1C1B1A` | 4.67:1 | 3:1 | pass |
| Non-text | Control outline `#878580` | section fill `#282726` | 4.04:1 | 3:1 | pass |
| Non-text | Control outline `#878580` | form field `#100F0F` | 5.19:1 | 3:1 | pass |
| Selection | Body text (ink) `#CECDC3` | default selection `#1c2c3b` | 8.93:1 | 4.5:1 | pass |
| Selection | Muted text `#918F8B` | default selection `#1c2c3b` | 4.42:1 | 3:1 | pass |
| Selection | Link `#5C93C5` | default selection `#1c2c3b` | 4.37:1 | 3:1 | pass |
| Tooltip | Tooltip text (paper) `#100F0F` | tooltip (ink) `#CECDC3` | 11.98:1 | 4.5:1 | pass |


### Checked in the running app

- **Selection and caret.** `--text-selection` is the accent mixed at 20% (light) or 25% (dark) with transparent; the caret is the ink, `#293C4D` / `#DCE3EA`. The contrast of text on the selection is in the tables above.
- **Links are not colour-only**, the same in all four styles and both views. Internal links: solid underline at 55% of the link colour (`rgb(0, 102, 188)` / `rgb(130, 182, 232)`); unresolved: dotted underline in the palette's red (`rgb(176, 42, 58)` / `rgb(242, 157, 168)`); external: underline plus Obsidian's arrow icon.
- **Keyboard focus,** with real Tab key events (focus emulation turned on through `dev:cdp`, as the window was not frontmost): a link in Reading View gets a 2px solid outline in `rgb(0, 102, 188)` / `rgb(130, 182, 232)` with a 2px offset ([light](../../media/evidence/focus-link-light.jpg), [dark](../../media/evidence/focus-link-dark.jpg)); view-header buttons and the search field's buttons a 3px ring in the same colour, the search field a 2px ring ([view header, light](../../media/evidence/focus-view-header-light.jpg)).
- **Search highlights** (in-note search for "measure" in Editorial essay, typed into the search field): counter "1 / 2"; the active match has a 3px ring in the accent colour as Obsidian adjusts it at run time (`rgb(0, 103, 194)` / `rgb(151, 198, 236)`) in both views and modes. [Dark, Live Preview](../../media/evidence/search-highlight-dark-live-preview.jpg).
- **Touch targets** (mobile emulation, phone layout, 390px): view-header actions 44 × 44px, navigation bar buttons 49 × 52px, Obsidian's own sizes. Not measured on a device.
- **Phone layout** (mobile emulation, 390 × 844px): no sideways scroll (section 5); the text starts 23.4px from the edge and is 328px wide. [Everyday, light, Reading View](../../media/evidence/phone-390-everyday-light-reading.jpg), [Technical, light, Live Preview](../../media/evidence/phone-390-technical-light-live-preview.jpg), [Editorial, light, Reading View](../../media/evidence/phone-390-editorial-light-reading.jpg), [Portfolio, dark, Reading View](../../media/evidence/phone-390-portfolio-dark-reading.jpg). D4 stays fixed: the `Shell` code label in Technical runbook (box y 714–742) is clear of the first code line (text from y 748).

## 7. Elements remain functional

On Scratch copies of `Elements` and `Callouts and embeds` in each of the four styles, with real mouse events at the element's centre:

| Check | Reading View | Live Preview |
|---|---|---|
| Task checkbox click toggles `[ ]` / `[x]` and back | PASS in all four styles (file changed) | PASS in all four (editor text changed and changed back) |
| Fold and unfold an H2 | PASS in all four | PASS in all four (the section's lines hid and came back) |
| Fold a foldable callout ("Expanded, but foldable") | PASS in all four | PASS in all four |
| Nested callouts to the third level render | PASS | PASS |
| Footnote reference click scrolls to the footnote | PASS in all four (0 → about 3000px) | not tested |
| Copy code | PASS in all four (the button copied the block's 365 characters; the clipboard was restored) | not tested |
| Follow an internal link | PASS (opened `Headings`), Everyday | not tested |
| Hover preview | PASS (popover 452px wide showing the linked note in its own Editorial style; [image](../../media/evidence/hover-preview-light-reading.jpg)), Everyday | not tested |
| Tag click opens search | PASS (`tag:#design-test`), Everyday | not tested |
| Math (3 `mjx-container`), Mermaid (2 SVGs), embeds render | PASS in all four | PASS in all four |
| Properties | Unfold, list and strip layouts measured (below); editing by typing was not repeated | same |

By element, both views unless stated; values were identical in Reading View and Live Preview wherever "both views" is written:

- **Completed tasks** are muted, not struck through: `text-decoration-line: none`, colour `rgb(79, 98, 116)`, in every style, both views. Printed the same (section 11).
- **Tables.** Every style: header fill `rgb(223, 231, 238)` at weight 650, a 1px rule between rows, no vertical borders. Style classes on `Table styles editorial` (numbers, striped, tabular), `technical` (grid, small, nowrap, striped), `portfolio` (center, striped) and `none`: row numbers from a counter, stripes on alternate rows (`rgb(233, 238, 243)`), 1px cell borders with grid, `tabular-nums`, small text (13.1px in Technical), `white-space: nowrap`, all identical in both views; without classes none apply. A narrow table sits centred in Everyday, Editorial and Portfolio (equal space either side) and at the left in Technical. [Editorial, Reading](../../media/evidence/table-styles-editorial-light-reading.jpg). Dataview tables were not repeated in this walk.
- **Quotations** (`Quotes editorial`, `technical`, `portfolio`), both views: a plain quotation has a 4px rule on a fill, upright 16px Inter in Technical and Editorial, italic 19.1px serif in Portfolio; a `[!quote]` callout follows the style's callouts (bare in Editorial, a 4px or 3px rule on a fill elsewhere); a featured quote (`[!quote|feature]`) has no rule or fill and is italic at 18px (19.1px in Portfolio). [Portfolio, dark, Reading](../../media/evidence/quotes-portfolio-dark-reading.jpg), [Live Preview](../../media/evidence/quotes-portfolio-dark-live-preview.jpg).
- **Callouts**, 17 top-level callouts per fixture, both views: tinted with a 4px rule and a title in Technical, a 3px rule in Everyday and Portfolio, square corners; in Editorial every callout is bare (no tint, no outer rule, the icon in its own column, laid out as a grid). `|bare` gives that layout in Technical; `|boxed` gives an Editorial callout the tinted box with a 3px rule and its title; with both, bare wins. [Editorial](../../media/evidence/callouts-editorial-light-reading.jpg), [boxed in Editorial](../../media/evidence/callouts-boxed-editorial-light-reading.jpg), [bare in Technical](../../media/evidence/callouts-bare-technical-light-reading.jpg).
- **Monochrome callouts** (`composure-callouts-monochrome`): all 12 types share one rule, title colour (`rgb(79, 98, 116)`) and fill; types still differ by icon and title.
- **Embeds** (`Embeds across presets`): a 2px rule, a title and text indented 22px. **Seamless embeds** (`Embeds seamless editorial`, `technical`, `portfolio`, and the `composure-embed-seamless` setting on `Embeds across presets`): no rule, no title, text at the page's text edge (0px), in both views.
- **Properties** (`Properties`, 14 properties): the list is a column 684px wide with 13px muted labels; with Properties display set to Strip the visible properties flow as wrapping lines (13 on 6 lines at Editorial's 680px, `cssclasses` left out), in both views. [List](../../media/evidence/properties-list-light-reading.jpg), [strip](../../media/evidence/properties-strip-light-reading.jpg).

Images: on `Images`, `Images technical`, `Images portfolio` and `Portfolio travel journal`, scrolled top to bottom in both views, 13 images each: no image outside a Patchwork block had a displayed aspect ratio more than 0.004 from its natural ratio, except the fixture's deliberately distorted `![[peru-sillustani-tower.jpg|200x100]]`, which Obsidian draws at the size written; none uses `object-fit: cover`, none has rounded corners, none is taller than 80% of the window; the widest is 1024px in Editorial (a hero at its natural width), 1050px in Technical and 1100px in Portfolio (the canvas).

## 8. Patchwork

Patchwork 1.1.2 installed and enabled. `Fixtures/Patchwork.md` (Everyday) and `Fixtures/Patchwork portfolio.md`, both views: the gallery is Patchwork's, the collage renders, and the first gallery row measures 354 + 136 + 219px plus two 8px gaps (725px, the Everyday column) and 541 + 209 + 334px plus two 8px gaps (1100px, the Portfolio canvas), identical in Reading View and Live Preview, no sideways scroll. [Enabled](../../media/evidence/patchwork-portfolio-light-reading-enabled.jpg).

**Patchwork disabled** (`app.plugins.disablePlugin('patchwork')`, then enabled again): plain stacked images, ratios kept (13 images, none distorted), none wider than 1024px, in both views. [Disabled](../../media/evidence/patchwork-portfolio-light-reading-disabled.jpg).

## 9. No style leakage

Values per pane: line height / body font / inline title size / text column.

| Scenario | Result |
|---|---|
| Vertical split, Technical runbook \| Portfolio travel journal, all four view combinations | Technical 1.5 / Inter / 30px / 628px; Portfolio 1.7 / Composure Serif / 42.5px / 580px, every time. [Image](../../media/evidence/split-technical-reading-portfolio-live-light.jpg) (Technical in Reading View, Portfolio in Live Preview) |
| Switch notes in both panes (Editorial \| Everyday, then Portfolio \| Everyday) | Each pane took its new note's values at once (1.65 / Inter / 47.6px, 1.55 / Inter / 26px, then 1.7 / serif / 42.5px); the other pane unchanged |
| Transclusions (`Embeds across presets`, Technical host) | The three embedded notes and sections (one of them a note whose own classes say Portfolio) all read at line height 1.5 in Inter, with Technical's Public Sans H2 and its 2px rule, in both views. Embeds take the host's note style, as documented. [Image](../../media/evidence/embeds-host-technical-light-reading.jpg) |
| Theme switch Composure → default → Composure | Default: paper white, system font, H2 23.4px, no rule. Back: every computed value of Technical runbook (title, H1–H3, paragraph, quote, link, code, table header, list item) identical to before |
| App reload (`obsidian reload`) with a Technical \| Portfolio split | Both panes restored with their own values; theme Composure |
| Popout window | Section 3 |

## 10. Classes and optional plugins

Line height / body font / inline title / text column, identical in Reading View and Live Preview:

| Note (classes) | Shows as |
|---|---|
| `Weekend jobs` (none) | Everyday (1.55, Inter, 26px, 725px) |
| `Default sample` (`unrelated-example`) | Everyday |
| `Preset unknown class` (`unrelated-example`, `composure-unknown`, `Composure-Technical`) | Everyday |
| `Editorial sample` (`composure-editorial`, `unrelated-example`) | Editorial (1.65, Inter, 48px, 680px) |
| `Technical sample` (`composure-technical`, `unrelated-example`) | Technical (1.5, Inter, 30px, 1050px) |
| `Portfolio sample` (`composure-portfolio`, `unrelated-example`) | Portfolio (1.7, Composure Serif, 42.5px, 580px) |
| `Preset conflict` (all three plus `unrelated-example`) | Portfolio |

A note with no recognised class is Everyday; unknown and wrongly cased classes are harmless; several style classes resolve to Portfolio. There is no default note style setting (COM-92), so nothing else can change these. Width classes behave the same way (section 3).

**Without the companion plugin:** the walk ran with Composure Companion disabled. With it enabled and nothing changed, `body` carried no `composure-*` class and no `--composure-*` variable, and the four realistic fixtures in both views and both modes (16 states, 9 elements each: title, H1–H3, paragraph, quote, link, inline code, text column; font, size, weight, style, line height, colours, borders, padding, margins, letter spacing, alignment, width) matched the disabled state in every value. **Without Patchwork:** section 8.

## 11. Print and PDF

Exported from **dark mode** through Obsidian's export code (A4, default margins, scale 100, file name not included):

| Note | Pages | Pages shown |
|---|---|---|
| Weekend jobs (Everyday) | 1 | [p1](../../media/evidence/pdf-everyday-from-dark-p1.jpg) |
| Technical runbook | 2 | [p1](../../media/evidence/pdf-technical-from-dark-p1.jpg) |
| Editorial essay | 2 | [p1](../../media/evidence/pdf-editorial-from-dark-p1.jpg) |
| Portfolio travel journal | 10 | [p1](../../media/evidence/pdf-portfolio-from-dark-p1.jpg) |
| Callouts and embeds (Editorial) | 5 | [p1](../../media/evidence/pdf-callouts-editorial-from-dark-p1.jpg) (bare callouts) |
| Quotes portfolio, Callouts bare technical, Elements technical, Elements in Everyday, Print stress, Table styles technical, Embeds seamless editorial | 2, 2, 4, 5, 13, 1, 2 | (all pages looked at; not kept) |

White paper and the light ink in every export, no app chrome, properties not printed, note styles kept (Everyday's small bold headings, Technical's rule above each H2, Editorial's centred serif title, short rule and standfirst, Portfolio's centred serif italics and capitals). In Print stress the long code block wraps and continues over four pages, the 35-row table breaks between rows with its header repeated, the wide table fits the page with words broken in narrow columns (documented), the long callout continues on the next page, the folded callout prints open, the portrait photograph moves whole to the next page, and no heading was left at the foot of a page in the 49 pages looked at. Featured quotes print with their marks and attribution; bare callouts as on screen; math and Mermaid diagrams print; completed tasks print muted without a line through; no copy buttons or fold arrows. Fonts embedded: Inter, Composure Public Sans, Composure Serif, Menlo, and MathJax's own.

Two things stood out, both on `Table styles technical`. Its tables were cut at the right edge of the page with a scrollbar drawn beneath, because the note's `composure-table-nowrap` still applied in print (D7); fixed in COM-120, after which all seven columns of the numeric table are on the page ([after](../../media/evidence/pdf-table-styles-technical-nowrap-fixed-p1.jpg)). And its Bases table view prints its own toolbar (Group, Search) and a scrollbar: the default theme prints exactly the same, so it is recorded as a limit, not a defect. Export limits are in [`docs/user/limits.md`](../../user/limits.md) (PDF export).

## 12. Network, edits and responsiveness

- **Network.** `theme.css` has no `@import`; its only `url()`s are embedded `data:` fonts and images. `npm run validate` (`test/build.test.mjs`, "the theme loads nothing from the network") passes.
- **No unexpected edits.** After the walk `git status` shows no change under `composure-test-vault/`: fixtures were never edited (clicks used copies in `Scratch/com108/`, deleted afterwards). Font size, zoom, readable line length, mobile emulation, window size, mode and plugins were restored.
- **Responsiveness** with a generated `Scratch/com108/Long note.md` (2,105 lines: 110 sections with a heading, a list with a task, a table, a code block, a callout, and in the first 60 sections a photograph from the fixtures; `composure-portfolio`), two runs each, window 1414 × 1000, on a 165Hz display:

| Theme | View | Open to first paint | Scroll, 150 frames at 120px per frame | Frames over 50ms |
|---|---|---|---|---|
| Composure | Reading View | 63–64ms | median 6.0–6.1ms, p95 9.4–10.9ms, max 13ms | 0 |
| Default | Reading View | 49–52ms | median 6.0ms, p95 8.2–9.3ms, max 11ms | 0 |
| Composure | Live Preview | 36–45ms | median 6.0–6.1ms, p95 7.8–9.7ms, max 21ms | 0 |
| Default | Live Preview | 22–35ms | median 6.0ms, p95 8.7–9.2ms, max 15ms | 0 |

"Open to first paint" is from `leaf.openFile` to two animation frames later (Obsidian renders lazily); scrolling sets `scrollTop` once per animation frame, so a median of 6ms is the display's frame rate. Composure opens the note about 12ms later than the default theme and scrolls as smoothly. Rough figures from one machine, not an absolute claim; typing, a Canvas and the cost of `:has()` were measured in COM-77 (`release-governance.md`, "Performance check").

## Companion plugin

Out of scope for this walk: the plugin lives in its own repository since COM-39 and is tested there. The table below is the COM-10 record of the first prototype, kept unchanged for reference; it was not repeated on this build, and the plugin has changed a great deal since (its settings page, Style and Width buttons, block options).

Composure Companion 0.1.0 (prototype, `plugin/`; then named Composure Presets, id `composure-presets`, renamed in COM-43), build of branch `COM-12-plugin-menu`, Obsidian 1.15.1 on macOS 26.6.2, Composure theme, light unless stated, window 1414 × 1145. Menus were driven with Obsidian's own menus (`nativeMenus` off; macOS uses native menus by default, not captured). Every case used a note in `Scratch/plugin/` and compared the file before and after from the shell (`diff`, modification times). Unit tests: 119 (`cd plugin && npm test`).

| # | `Acceptance.md` line (abridged) | Result | Facts |
|---|---|---|---|
| P1 | Choose each style from a Markdown view; only owned cssclasses change; unrelated classes and properties survive | PASS (with the serializer disclosure) | Header action → Technical on a note with `[wide-tables, composure-editorial, Composure-Portfolio]`, eight other properties and a legacy `cssclass`: the list became `[wide-tables, composure-technical, Composure-Portfolio]`; every other key and value and the key order survived, `cssclass` untouched. Obsidian's serializer also reformatted the frontmatter (comments removed, quotes dropped, flow lists to block lists, `1.0` → `1`, `0x1F` → `31`, `007` → `7`, `>` block to one line), listed in `plugin/README.md`. Each of the four choices exercised from the header action, the file menu and the commands. [Before](../../media/evidence/plugin-before-default-light-reading.jpg), [menu](../../media/evidence/plugin-view-action-menu-light.jpg), [after: Technical](../../media/evidence/plugin-after-technical-light-reading.jpg), [dark, Live Preview](../../media/evidence/plugin-view-action-menu-dark-live-preview.jpg), [file menu](../../media/evidence/plugin-file-menu-light.jpg), [commands](../../media/evidence/plugin-command-palette-light.jpg) |
| P2 | Explicit Editorial overrides a Technical global default; Use default removes owned classes only | PASS | Style Settings default set to Technical: an unclassed note's menu ticked "Use default (Technical)", paragraph line height 24px; choosing Editorial wrote `[composure-editorial]`, line height 26.4px; Use default (Technical) removed the property (and the empty frontmatter), 24px again. Use default on `[keep-me, composure-technical]` left `[keep-me]`; on `[composure-portfolio, a, composure-editorial]` left `[a]` (unit test). Style Settings reset afterwards |
| P3 | No-op, missing or empty properties, legacy scalar, unknown classes, several recognised classes, malformed YAML, unsupported types handled safely | PASS | Reselecting Technical on `[composure-technical]` and on the text value `composure-technical`: notice "Already Technical; nothing changed", file and modification time unchanged. No frontmatter + Editorial: frontmatter created with `cssclasses: [composure-editorial]`. Empty `cssclasses:` + Use default: unchanged; + Portfolio: `[composure-portfolio]`. Text value `wide-tables composure-technical` (which 1.15.1 does not apply at all): menu line "Obsidian ignores several classes in one text value; choosing writes a list", Portfolio wrote `[wide-tables, composure-portfolio]`. Legacy `cssclass: composure-portfolio` kept on every write. Conflict `[composure-editorial, mine, composure-portfolio]`: menu line "Several Composure classes: Portfolio is in effect", Portfolio ticked; Technical repaired it to `[composure-technical, mine]`. `cssclasses: 3` and a map: notice with the reason, file unchanged. Unparsable YAML: notice "This note's properties (YAML) can't be read…", file unchanged. [Conflict](../../media/evidence/plugin-conflict-light-reading.jpg), [refusal](../../media/evidence/plugin-refusal-notice-light.jpg) |
| P4 | Note switch while the menu is open, concurrent panes, rename or delete, external metadata change, sync arrival, failed write, unload and reload; never the wrong file; no duplicate actions | PARTIAL: sync arrival untested | Menu opened on note A, note B made active, Portfolio chosen: A changed, B byte-identical. Same note in two panes: one modify event, both panes' wrappers carried the new class. Renamed between opening the menu and choosing: the renamed file was written, the old path did not reappear. Deleted (to the vault trash) in between: notice "The note was deleted or is no longer in the vault…", no file recreated. File rewritten externally while the menu was open (`added-meanwhile` added): the write kept it. Read-only file: notice with `EACCES`, file unchanged. Disable: 0 actions, 0 commands, no file-menu items; re-enable after three cycles: exactly one action per Markdown view (4 views; new tabs and splits too); lazily loaded tabs after a restart got one when activated; image views none. Sync arrival was only simulated by external writes |
| P5 | Keyboard and menu access, mobile command access, accessible labels and feedback, theme not installed or inactive, no writes at startup or when opening a note | PARTIAL: mobile emulation only; screen readers untested | The header action is a `<button>` labelled "Presentation"; Enter opened the menu, arrow keys moved through it, Escape closed it and returned focus to the button (real key events). Mobile emulation: the five commands present, the action (36 × 32px) in the header, the menu opened from it ([image](../../media/evidence/plugin-mobile-emulation-menu.jpg), tablet-width window). Default theme active: the menu said "Use default" and Portfolio still wrote correctly. Modification times of all 82 notes identical across a reload with four tabs open and five more notes opened. Every choice gives a notice |
| P6 | Unit tests for normalisation and conflict priority; integration test of `processFrontMatter` and YAML formatting; serializer limits documented | PARTIAL: the integration checks are manual | 119 unit tests (parsing, describe, plan, apply, menu state, messages). `processFrontMatter` behaviour checked in the app: it rewrites the file even when nothing changes, a throwing callback writes nothing, invalid YAML throws `YAMLParseError`; the serializer's changes are listed in `plugin/README.md`. Not automated (needs a running Obsidian) |

## Obsidian 1.16.2 (COM-122)

2026-12-24. Not a new walk: the matrix above was not repeated. Obsidian 1.15.1 and 1.16.2 ran side by side as separate instances on copies of the test vault, both on the 1.15.1 installer (Electron 43.8.9, Chromium 150), with Patchwork 1.1.2, Dataview 0.5.68 and Composure Companion 1.0.2 on. Screenshots are on the ticket.

| Check | Result |
|---|---|
| Selectors and variables of `theme.css` against both versions' `app.css` and `app.js` | No selector lost. Two variables the theme sets are no longer read (slider thumb border and focus shadow) |
| Every element's computed style and box, 29 fixtures, Reading View and Live Preview, light; seven of them also dark, covering the four note styles. Released theme (1.0.0), 1.15.1 against 1.16.2 | FAIL: callout content indent and gaps, inline code radius and Live Preview fill, code block padding, language label radius, footnote references (defect D8) |
| The same, this change on 1.15.1 against 1.0.0 on 1.15.1 | Pass: every element identical |
| The same, this change on 1.16.2 against 1.0.0 on 1.15.1 | Pass for callouts and code. Left: footnote references (a raised number in the link colour, the owner's choice of 2026-12-24), the copy button's size, Live Preview heading lines 1 to 2px, a Patchwork collage at the top of a callout 8px lower |
| Settings (Editor, Appearance, Composure Companion), light | Toggles were rounded rectangles (D8); pills after the change. Steppers and dropdowns take the theme's outline |
| Properties, unfolded, Live Preview, light | Same rows and values; dates have no calendar icon (Obsidian's change); the block is 4px taller |
| PDF export, Callouts and embeds technical, A4 | Five pages, identical pixel for pixel between the versions at 60 dpi |
| Composure Companion 1.0.2: loads, header buttons, More options, image menu, Properties fold, settings page | Pass, same as on 1.15.1; no new errors in the console |
| The current installer (Electron 45.3.4, Chromium 156), theme 1.0.1 on 1.16.2 (COM-125): the same 64 dumps against those taken on Electron 43.8.9 | Pass: 57 identical element for element. 7 differ only in content sized after it loads: the PDF embed in the two Images fixtures (Obsidian sets its height inline to fit the page once the PDF has loaded; 800px before), the Patchwork fixture's gallery, and 5px of total height in Callouts and embeds |
| Settings, Properties and PDF export on the current installer | NOT CHECKED |
| Mobile emulation, keyboard focus, popout windows, the other PDF fixtures | NOT CHECKED on 1.16.2 |

## Defects found

D1 to D4 were found in COM-10 and D5 and D6 in COM-36; all six were fixed in later tickets, as the Status column records, with the measurements of those walks. This walk found D7, fixed in COM-120. D8 was found on Obsidian 1.16.2 in COM-122.

| Id | Title | Reproduce | Expected | Actual (measured) | Evidence | Severity | Status |
|---|---|---|---|---|---|---|---|
| D1 | The first heading of a note sits lower in Live Preview than in Reading View | Any preset, light or dark: open a note whose body starts with a heading, compare the views | Same gap between the properties (or inline title) and the first heading | Gap from the properties hairline to the H1 glyphs: Reading View 31px in all presets; Live Preview 61px (Technical runbook), 70px (Editorial essay), 81px (Portfolio travel journal). Without front matter (`Headings`) Live Preview is 14px lower. Cause seen in the DOM: with front matter, the first child of `.cm-content` is a zero-height element, so the theme's `.cm-line.HyperMD-header:first-child` rule never matches and the heading gets the full section gap | [image](../../media/evidence/defect-first-heading-gap-portfolio-light.jpg) | Medium (visible at the top of most notes; parity) | **Fixed in COM-14.** The first heading after the hidden front matter widget (and a heading on the very first line) gets no space above it in Live Preview, as in Reading View. Gap from the hairline to the top of the H1 text box, Reading View / Live Preview: before 31 / 64, 31 / 74, 31 / 85px (Technical runbook, Editorial essay, Portfolio travel journal) and 19 / 34px (`Headings`, no front matter); after 31 / 32px in all three presets, light and dark, and 19 / 20px for `Headings`. CodeMirror's height map equals the DOM heights; caret, click mapping, selection and folding on the first heading unchanged. [After](../../media/evidence/fixed-first-heading-gap-portfolio-light.jpg) |
| D2 | Portfolio hero image differs between views in wide panes | Window 2540px, sidebars collapsed, readable line length on, `Portfolio travel journal` (`![[…|hero]]`, natural size 1600 × 533) | Same size in both views | Reading View: 2525 × 841px, scaled up past its natural size, from x = 0. Live Preview: 1600 × 533px centred at x = 463. At 1414px both are the pane width | [image](../../media/evidence/defect-hero-wide-reading-vs-live.jpg) | Low to medium (only panes wider than the photo; upscaling softens it) | **Fixed in COM-15.** Both views fill the pane up to the image's natural width and never enlarge it; narrower than the pane it is centred. Measured, image x / width / height in Reading View and Live Preview: window 2540px 463 / 1600 / 533 in both (before: Reading View 0 / 2525 / 841); 1800px 93 / 1600 / 533 in both; 1414px 0 / 1399 / 466 in both (unchanged). Same in Technical, Editorial and an unclassed note under the Style Settings Portfolio default; space above and below the hero 60px in both views; no sideways scroll; CodeMirror's height map equals the DOM height of the hero line. [After](../../media/evidence/fixed-hero-wide-reading-vs-live.jpg) |
| D3 | List bullets are round in the Technical PDF, square on screen | Export `Elements technical` (or any Technical note with a bullet list) to PDF, light or dark | Square bullets as in Reading View | Round bullets in the PDF | [image](../../media/evidence/defect-pdf-technical-round-bullets.png) | Low | **Fixed in COM-16.** The export has no `.list-bullet` spans (the bullets are the browser's own `disc` markers, at every level), so the screen's bullet radius never reached them. Technical now sets `list-style-type: square` on bullet items in print through a preset token. Rendered at 300 dpi: `Elements technical` prints square markers at all three levels (about 4.8px, the screen bullet's size); `Elements` and `Elements portfolio` page 1 renders are pixel-identical before and after (round); an unclassed note under the Style Settings Technical default prints square, as its screen bullets are; task items unchanged. [After](../../media/evidence/fixed-pdf-technical-square-bullets.png) |
| D4 | On a phone, the code block's language label touches the end of the first code line in Live Preview | Mobile emulation, 390px window, light, Live Preview, `Technical runbook` (`sh` block) | Label clear of the code | Label box x 300–346, y 376–404; first code line's text reaches x 334 at y 393–409, so they overlap by 34 × 11px. **Identical in the default theme** (label 300–345, text to 335): Obsidian's layout; the theme could add room | [Composure](../../media/evidence/defect-phone-code-label-composure.png), [default theme](../../media/evidence/defect-phone-code-label-default-theme.png) | Low (native) | **Fixed in COM-17.** On a pane of 600px or less (the Markdown leaf, a named size container) the opening fence line of a Live Preview code block is made as tall as the label needs (21 → 37px on the emulated phone, 21 → 36px in a 560px desktop window), so the label sits above the first code line whatever its length. Mobile emulation, 390px, light: label y 399–426, first code line's text now starts at y 432 (before 416), no overlap; the same with a `JavaScript` label in Editorial and Portfolio, and in dark. Unchanged (measured before and after): Reading View at 390px (block 328 × 81, copy button) and desktop at 1414px in both views (fence line 21px, label 44 × 26, block 850 × 66); a 640px window (pane over 600px) keeps 21px. CodeMirror's height map equals the DOM heights with and without the caret in the block; caret, click mapping and selection in the first code line work; the fence line keeps its height while editing (Obsidian removes the label then), so nothing jumps. Mobile emulation, not a real device. [Before and after](../../media/evidence/fixed-phone-code-label-composure.png) |
| D5 | A Bases embed makes a phone-width note scroll sideways by 1px | Mobile emulation (`dev:mobile on`), window 390 × 844 (phone layout), light or dark, Reading View or Live Preview: open `Fixtures/Table styles technical.md` and scroll to its Bases table (`base` block) | No horizontal page scroll, as with the default theme | The Bases embed is 391.2px wide, from x −0.6 to 390.6, in a 390px scroller whose side padding is 23.4px; `scrollWidth` 391 against `clientWidth` 390, so the page moves 0.5–1px sideways. Default theme at the same size: embed exactly 390px, padding 24px, no scroll. At a 400px phone window the padding is 24px and there is no scroll; no desktop pane (320px to 2240px) showed it | (measured only; a 1px shift does not show in a capture) | Low | **Fixed in COM-78.** On phones Obsidian declares the Bases embed's edge-to-edge width and shift on `body.is-phone` with `--file-margins-x`, so they resolved to body's 24px instead of the note's 23.4px padding. The theme declares them again on the note with its own margin. After, mobile emulation 390 × 844: the Bases embed is x 0 to 390 (390px), `scrollWidth` 390 = `clientWidth` 390 in Reading View and Live Preview, light and dark; all 49 notes in both views and modes at 390px show no sideways scroll. Obsidian's own reset inside callouts still applies. Mobile emulation, not a real device. |
| D6 | In print, a heading at the start of an embedded section has no space above it in a seamless note | Export `Fixtures/Embeds seamless editorial.md` to PDF (any mode; A4, default margins) and compare the two "Field notes" headings on page 1 | The same space above the heading as when the whole note is embedded, as on screen (49px above both in Reading View) | Text box gap from the previous line to the heading (pdftotext): 33.5pt above "Field notes" in the whole-note embed, 2.8pt above "Field notes" in the heading embed (`![[Embed source#Field notes]]`), so it touches the paragraph before. Not checked for embeds without `composure-embed-seamless` | (measured only) | Low (print only) | **Fixed in COM-79.** The export builds embeds without the sizer, so the section's heading was the embedded wrapper's first child and lost its top margin; it happened without seamless embeds too (3.5pt). In print the theme now gives it the gap a heading has after a paragraph: in an ordinary embed the empty title is a flex box, so margins add up and the heading gets the difference of heading and paragraph spacing; a seamless embed hides the title, so they collapse and it gets the full heading spacing. After (pdftotext, gap above "Field notes", whole-note / heading embed): seamless Editorial 33.5 / 32.8pt, Technical 30.5 / 30.5, Portfolio 41.0 / 41.0; without seamless Editorial 33.5 / 33.5, Technical 30.5 / 30.5, Portfolio 41.8 / 41.0; seamless from the Style Settings toggle 32.8 / 33.5. Screen unchanged (print rules only). [Seamless](../../media/evidence/pdf-embeds-seamless-editorial-p1.jpg), [ordinary](../../media/evidence/pdf-embeds-plain-editorial-p1.jpg) |
| D7 | A no-wrap table is cut off at the page edge in PDF export | Export `Fixtures/Table styles technical.md` (`composure-table-nowrap` among its classes) to PDF, A4, default margins, light or dark | Every column on the page, as with any other table in print | "A numeric table" is cut at the right edge of the page (its last column, Note, mid-word) and a scrollbar is drawn under it. In the print DOM Obsidian gives the table's wrapper an inline `overflow-x: auto`, which the theme's print rule cannot override; ordinary tables fit anyway because print limits them to the page width, but `--table-white-space: nowrap` still applies | (seen in the exported page; not kept) | Low to medium (print only, and only with the no-wrap class) | **Fixed in COM-120.** In print a no-wrap note's cells wrap again (`--table-white-space: normal` on the note in `90-print.css`), so the table takes the page width like any other. After: the numeric table's seven columns are all on the page, no scrollbar; long figures break inside narrow columns, as documented for wide tables. On screen unchanged: cells `white-space: nowrap` in both views, and the table scrolls sideways in Live Preview. [After](../../media/evidence/pdf-table-styles-technical-nowrap-fixed-p1.jpg) |
| D8 | On Obsidian 1.16 callouts, inline code, code blocks and toggles lose the theme's shapes and spacing | Theme 1.0.0 on Obsidian 1.16.2, any note with a callout, inline code or a code block, either view; Settings for the toggles | As on 1.15.1 | Callout content `padding-left` 24px (was 0), so a bare callout's text sits 24px from its rule; callout margins in Reading View 10.4px in Technical, 15.2px in Everyday and Editorial (were 16px); inline code radius 2px (was 0) and, in Live Preview, the code block fill `rgb(215, 225, 235)` instead of the quote fill `rgb(233, 238, 243)`; code block padding 16px 20px (was 12px 16px); language label radius 2px; toggles radius 6px (was 24px) | On the ticket (COM-122) | Medium: nothing unreadable or broken, but the two views disagree on inline code and the bare callout loses its alignment | Fixed in COM-122 by setting the variables Obsidian 1.16 added; measured identical to 1.15.1 afterwards, and unchanged on 1.15.1 |

## Known limitations (not defects)

- **L1. Paragraph gaps in Live Preview are blank source lines** (decision log, COM-3 and COM-4). Live Preview is therefore looser than Reading View in every note style (visible in every pair of captures in section 1). As documented.
- Attribution written as a closing list item in a plain quotation shows as typed in Live Preview, as documented.
- Hover previews show the linked note's own note style at the full title size (a 48px Editorial title in a popover about 450px wide), because they sit outside a Markdown leaf (decision log, COM-7).
- `composure-table-center` does not apply to Dataview tables, which always fill the text column, as documented.
- An explicitly sized image (`|200x100`) is drawn at the size written, even if that distorts it; that is Obsidian's behaviour.
- Mobile emulation is not a real device; the phone and tablet results in this file do not stand for iOS or Android.

## How to repeat

`.agents/facts/testing.md` and `docs/dev/guides/Obsidian-DOM-notes.md` describe driving the app. The contrast tables come from `node scripts/contrast-report.mjs`. When reading a Reading View root in a note with embeds, select `.markdown-reading-view > .markdown-preview-view`: an embed in the Live Preview editor contains its own `.markdown-preview-view`, which comes first in the document. In Reading View a note with front matter has a hidden `pre.frontmatter` with its own copy button: leave it out when looking for a code block.
