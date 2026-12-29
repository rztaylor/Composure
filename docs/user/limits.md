# Known limits

[Guide index](README.md) · Previous: [Companion plugin](companion-plugin.md)

What Composure does not do, where the two views differ, and what has not been tested. Nothing on this page is hidden elsewhere in the guide.

## Platforms

- **Tested on macOS desktop only, with Obsidian 1.15.1 and 1.16.2.** The full acceptance walk was on 1.15.1; on 1.16.2 the same notes were measured against it side by side on the 1.15.1 installer's browser engine, and measured again on Obsidian's current installer (Electron 45), with the same result.
- **Windows, Linux, iOS and Android are untested.** Phone-width layouts were checked in Obsidian's mobile emulation on a desktop, never on a real device.
- **Minimum Obsidian version: 1.4.5.** This comes from research into the features the theme uses, not from running older versions.
- **Older installers.** Obsidian's browser engine comes with its installer, not with in-app updates. Some of Composure's colours need an engine from an installer of about version 1.2.7 or later (confirmed for 1.4.5); on an older one those colours fall back. If you have updated Obsidian for years without reinstalling, download a fresh installer.
- **iOS 16.5 or later** is needed for everything the theme uses, although Obsidian itself runs on iOS 15. On iOS 16.4 the colours work, but image placement, the opening paragraph, quotation bylines, bare callouts and Properties as a strip fall back to Obsidian's own layout; on desktop these need an installer as recent as the colours do.
- Right-to-left notes and screen readers have not been tested.

## Reading View and Live Preview

The two views match in structure, but not in every measurement.

- **Paragraph spacing.** In Live Preview the gap between paragraphs is your blank line, so it is looser than in Reading View, in every note style.
- **Attribution in plain quotations.** A quotation's closing `- Name` line shows as typed in Live Preview and as a small attribution in Reading View and PDF. Use `<cite>` or a featured quote if it must look the same in both.
- **Long code lines** wrap in Live Preview and scroll in Reading View.
- **The opening paragraph of Editorial and Portfolio** (Editorial's standfirst, Portfolio's centred opening) is recognised only when it is a plain paragraph. A paragraph with a line break inside it (Shift+Enter, or Obsidian's Strict line breaks off and a single Enter) or with an image or embed inside it is set as ordinary text, in both views. A `%%` comment in the paragraph makes no difference. Two cases differ between the views: with Strict line breaks on, a paragraph written across several source lines with single Enters is the standfirst in Reading View, which joins the lines, but not in Live Preview; and a paragraph that starts with an HTML comment (`<!-- … -->`) is the standfirst in Live Preview only. A first line that is only a `%%` comment takes the standfirst's place in both views: the paragraph after it is ordinary text, so put such a comment lower down. In Live Preview the standfirst is the note's first paragraph as typed, so typing a new first line above it makes that line the standfirst.
- **A heading after a `---` break** shows only the break, not its rule above as well; in Live Preview the rule above comes back while the cursor is on the break's own line, because the break is then shown as `---`, and the heading moves down by the rule and its gap (about 11px under a Technical second-level heading) until the cursor leaves.

## Images

- A hero image's alt text is the word "hero", which is what a screen reader reads.
- A hero image is never enlarged beyond its own pixel width.
- Alt text is never shown as a caption; use `<figure>` and `<figcaption>`, or Patchwork.

## Tables

- The table styles apply to every table in a note, or in every note of a style, not to one table.
- Centring does not apply to Dataview tables, which always fill the width of the text. Row numbers, no-wrap and centring do not apply to Bases table views.

## Embedded notes and previews

- An embedded note always takes the note style of the note that embeds it; it cannot keep its own. An embedded note never has an opening paragraph set apart (Editorial's standfirst, Portfolio's centred opening) or the short rule under its title, and nor does a hover preview.
- A hover preview shows the linked note in its own style with full-size headings, which are large for a small pop-up.

## Properties

- In the strip, `cssclasses` is not shown, even with Composure Companion's **Show all** on. Edit it in the list, in Source mode or with the plugin's menus.
- The strip sizes each name and value to its text with a feature of newer browser engines (`field-sizing`). Where the engine lacks it (possibly older iPhone and iPad versions; untested), names and values keep their usual widths, so the strip has gaps and wraps sooner, but everything still works.
- A list value that fills its line, such as many tags on a phone, can put its field for a new item on a line of its own.

## PDF export

Most of these are Obsidian's:

- Properties are not part of the export.
- "Include file name as title" prints the file name as a title above the note, even when the note starts with its own first-level heading.
- The page is the measure: Portfolio's wide image canvas and hero images print at the page width.
- Wide tables (six or more columns) are fitted to the page in equal columns, so a long word in a narrow column can break mid-word.
- A block that must stay whole (an image, a table row) moves to the next page and can leave space at the foot of the previous one.
- A Bases view prints as Obsidian draws it, with its toolbar and, under a table view, a scrollbar; the default theme prints the same.
- No-wrap tables (`composure-table-nowrap`) wrap in print, so they fit the page.
- Folded callouts print open. A raw HTML `<details>` element prints as it is shown.
- Links keep their underline, but their URLs are not printed.
- A font chosen in Obsidian's Appearance settings is used in print instead of Composure's font.
- Export from a phone or tablet is not tested.

## Settings

- The settings need the Composure Companion plugin. Without it, the defaults apply and each note's `cssclasses` still work; a CSS snippet can set only Line spacing, Text width and Link colour.
- A text font chosen in Obsidian's Appearance settings overrides Composure's Sans-serif and Serif choices and Technical's Public Sans headings, including the serif of Editorial's title, headings and opening paragraph and of Portfolio's title, headings and text.
- System serif is tested only on macOS, where Obsidian uses Iowan Old Style. On Windows, Linux, iPhone, iPad and Android it should take the system's serif (Cambria, Georgia or Noto Serif, or New York on Apple's mobile devices), but that is not checked.
- There is no text size setting; use Obsidian's Font size.
- Width classes and the Text width setting do nothing while Obsidian's Readable line length is off.
- No setting changes a note style's own width, headings, callout layout or table alignment. A note can choose its own width and centre its tables with `cssclasses`, and one callout can be `boxed` or `bare`.

## Accessibility

- Text colours in every palette pass automated WCAG AA contrast checks, and keyboard focus is visible throughout the app.
- Obsidian's copy button on code blocks has no accessible name; that is Obsidian's, and Composure cannot change it.

## Companion plugin

Its limits are on [its own page](companion-plugin.md#limits).

## Reporting a problem

Open an issue at [github.com/rztaylor/Composure/issues](https://github.com/rztaylor/Composure/issues). Say which Obsidian version and operating system you use, the note's `cssclasses`, the view and the mode, and add a screenshot if you can.
