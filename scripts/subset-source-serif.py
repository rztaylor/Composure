#!/usr/bin/env python3
"""Builds the embedded Source Serif 4 subsets in src/fonts/ (COM-94).

Not part of the build or the tests: run it only to remake the two woff2
files, for example from a newer upstream release. Needs fontTools and brotli,
kept in a git-ignored virtual environment:

    python3 -m venv .cache/venv
    .cache/venv/bin/pip install fonttools brotli
    curl -fL -o .cache/fonts/sourceserif4-4.005R/SourceSerif4Variable-Roman.ttf \\
      https://raw.githubusercontent.com/adobe-fonts/source-serif/4.005R/VAR/SourceSerif4Variable-Roman.ttf
    curl -fL -o .cache/fonts/sourceserif4-4.005R/SourceSerif4Variable-Italic.ttf \\
      https://raw.githubusercontent.com/adobe-fonts/source-serif/4.005R/VAR/SourceSerif4Variable-Italic.ttf
    .cache/venv/bin/python -I scripts/subset-source-serif.py .cache/fonts/sourceserif4-4.005R

What it keeps (the reasons are in docs/dev/decisions.md, COM-94):
- the weight axis from 400 to 700; the optical-size axis pinned at 20, the
  font's own text size;
- the Latin range Public Sans uses (below), with the layout features
  fontTools keeps by default plus the figure, superior and inferior features
  Public Sans keeps;
- every name record, with the family renamed "Composure Serif": the Adobe
  release reserves the font name "Source", which a modified version may not
  use (SIL OFL 1.1, condition 3). The copyright and licence records stay.
"""

import io
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

FAMILY = "Composure Serif"
POSTSCRIPT = "ComposureSerif"
FACES = {
    "Roman": ("SourceSerif4Variable-Roman.ttf", "SourceSerif4-Latin.woff2", "Regular"),
    "Italic": ("SourceSerif4Variable-Italic.ttf", "SourceSerif4-Italic-Latin.woff2", "Italic"),
}
LIMITS = {"wght": (400, 700), "opsz": 20}
UNICODES = (
    "U+0000-00FF,U+0100-017F,U+02BB-02BC,U+02C6,U+02DA,U+02DC,"
    "U+2000-206F,U+20A0-20CF,U+2100-214F,U+2190-21FF,U+2212,U+2215"
)
EXTRA_FEATURES = ["lnum", "onum", "pnum", "tnum", "sups", "subs"]


def rename(font, style):
    """Replaces the reserved family name in every name record that carries it."""
    table = font["name"]
    for nid in (16, 17, 21, 22):  # typographic family names: one family now
        table.removeNames(nameID=nid)
    names = {
        1: FAMILY,
        2: style,
        3: f"{POSTSCRIPT}-{style}; subset for Composure",
        4: f"{FAMILY} {style}" if style != "Regular" else FAMILY,
        6: f"{POSTSCRIPT}-{style}",
        25: POSTSCRIPT,
    }
    for rec in list(table.names):
        if rec.nameID in names:
            table.setName(names[rec.nameID], rec.nameID, rec.platformID, rec.platEncID, rec.langID)
        elif rec.nameID > 255:  # named-instance PostScript names
            text = rec.toUnicode().replace("SourceSerif4Variable", POSTSCRIPT).replace("Source Serif 4", FAMILY)
            table.setName(text, rec.nameID, rec.platformID, rec.platEncID, rec.langID)


def make(source, style):
    font = TTFont(source, recalcTimestamp=False)
    font = instancer.instantiateVariableFont(font, LIMITS, updateFontNames=False)
    # Reload before subsetting: fontTools cannot subset an instanced font in place.
    buf = io.BytesIO()
    font.save(buf)
    buf.seek(0)
    font = TTFont(buf, recalcTimestamp=False)
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = list(options.layout_features) + EXTRA_FEATURES
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=subset.parse_unicodes(UNICODES))
    subsetter.subset(font)
    rename(font, style)
    font.flavor = "woff2"
    return font


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: subset-source-serif.py <folder with the upstream VAR .ttf files>")
    upstream = Path(sys.argv[1])
    out = Path(__file__).resolve().parent.parent / "src" / "fonts"
    for source_name, out_name, style in FACES.values():
        target = out / out_name
        make(upstream / source_name, style).save(target)
        print(f"{target.relative_to(out.parent.parent)}: {target.stat().st_size} bytes")


if __name__ == "__main__":
    main()
