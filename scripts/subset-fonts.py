#!/usr/bin/env python3
"""Builds the embedded font subsets in src/fonts/: Source Serif 4 (COM-94) and
Public Sans (COM-101).

A maintainer's tool, run by hand: not part of the build, the tests or CI,
which need only Node. Run it only to remake a family's two woff2 files, for
example from a newer upstream release, then rebuild theme.css. Needs Python 3
with fontTools and brotli, kept in a git-ignored virtual environment; the
pinned versions are the ones that made the committed files, which this
reproduces byte for byte:

    python3 -m venv .cache/venv
    .cache/venv/bin/pip install fonttools==4.69.1 brotli==1.2.1

    base=https://raw.githubusercontent.com/adobe-fonts/source-serif/4.005R
    dir=.cache/fonts/sourceserif4-4.005R
    for f in VAR/SourceSerif4Variable-Roman.ttf VAR/SourceSerif4Variable-Italic.ttf LICENSE.md; do
      curl -fL --create-dirs -o "$dir/${f#VAR/}" "$base/$f"
    done
    .cache/venv/bin/python -I scripts/subset-fonts.py source-serif "$dir"

    curl -fL --create-dirs -o .cache/public-sans/public-sans-v2.001.zip \\
      https://github.com/uswds/public-sans/releases/download/v2.001/public-sans-v2.001.zip
    unzip .cache/public-sans/public-sans-v2.001.zip -d .cache/public-sans/extracted
    .cache/venv/bin/python -I scripts/subset-fonts.py public-sans .cache/public-sans/extracted/fonts/variable

The licences are src/fonts/SourceSerif4-OFL.txt (LICENSE.md upstream) and
src/fonts/OFL.txt (OFL.txt upstream); compare them after an upgrade.

What it keeps (the reasons are in docs/dev/decisions.md, COM-94 and COM-101):
- the weight axis, 400 to 700 (Source Serif 4) or 800 (Public Sans); Source
  Serif 4's optical-size axis pinned at 20, the font's own text size;
- one Latin range for both (below), with the layout features fontTools keeps
  by default plus the figure, superior and inferior features;
- the copyright and licence records. The family is renamed "Composure ...":
  the Adobe release reserves the font name "Source", which a modified version
  may not use (SIL OFL 1.1, condition 3); Public Sans reserves no name, and
  is renamed so the file agrees with the name the theme gives it.
  test/fonts.test.mjs reads the names back.
"""

import io
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

FAMILIES = {
    "source-serif": {
        "family": "Composure Serif",
        "postscript": "ComposureSerif",
        "faces": [  # (upstream file, embedded file, style name)
            ("SourceSerif4Variable-Roman.ttf", "SourceSerif4-Latin.woff2", "Regular"),
            ("SourceSerif4Variable-Italic.ttf", "SourceSerif4-Italic-Latin.woff2", "Italic"),
        ],
        "limits": {"wght": (400, 700), "opsz": 20},
        # Upstream's names in the named-instance records, and what replaces them.
        "instances": [("SourceSerif4Variable", "ComposureSerif"), ("Source Serif 4", "Composure Serif")],
        "forbidden": "Source",  # the Reserved Font Name
        "all_languages": True,
        "recalculate_extents": True,
    },
    "public-sans": {
        "family": "Composure Public Sans",
        "postscript": "ComposurePublicSans",
        "faces": [
            ("PublicSans[wght].ttf", "PublicSans-Latin.woff2", "Regular"),
            ("PublicSans-Italic[wght].ttf", "PublicSans-Italic-Latin.woff2", "Italic"),
        ],
        "limits": {"wght": (400, 800)},
        "instances": [("PublicSansRoman", "ComposurePublicSans"), ("PublicSansItalic", "ComposurePublicSans-Italic")],
        "forbidden": None,
        # As first made (COM-3): English names only, and the header keeps the
        # full font's extents. Everything but the names is unchanged since.
        "all_languages": False,
        "recalculate_extents": False,
    },
}
NOTICE_IDS = (0, 7)  # copyright and trademark: they name the original, as they must
UNICODES = (
    "U+0000-00FF,U+0100-017F,U+02BB-02BC,U+02C6,U+02DA,U+02DC,"
    "U+2000-206F,U+20A0-20CF,U+2100-214F,U+2190-21FF,U+2212,U+2215"
)
EXTRA_FEATURES = ["lnum", "onum", "pnum", "tnum", "sups", "subs"]


def rename(font, style, spec):
    """Gives the font its Composure family name in every name record that carries one."""
    family, postscript = spec["family"], spec["postscript"]
    table = font["name"]
    for nid in (16, 17, 21, 22):  # typographic family names: one family now
        table.removeNames(nameID=nid)
    names = {
        1: family,
        2: style,
        3: f"{postscript}-{style}; subset for Composure",
        4: f"{family} {style}" if style != "Regular" else family,
        6: f"{postscript}-{style}",
        25: postscript,
    }
    for rec in list(table.names):
        if rec.nameID in names:
            table.setName(names[rec.nameID], rec.nameID, rec.platformID, rec.platEncID, rec.langID)
        elif rec.nameID > 255:  # named-instance PostScript names
            text = rec.toUnicode()
            for old, new in spec["instances"]:
                text = text.replace(old, new)
            table.setName(text, rec.nameID, rec.platformID, rec.platEncID, rec.langID)
    if spec["forbidden"]:
        left = [r.nameID for r in table.names if r.nameID not in NOTICE_IDS and spec["forbidden"] in r.toUnicode()]
        if left:
            sys.exit(f"the Reserved Font Name is still in name records {sorted(set(left))}")


def make(source, style, spec):
    font = TTFont(source, recalcTimestamp=False)
    font = instancer.instantiateVariableFont(font, spec["limits"], updateFontNames=False)
    # Reload before subsetting: fontTools cannot subset an instanced font in place.
    buf = io.BytesIO()
    font.save(buf)
    buf.seek(0)
    font = TTFont(buf, recalcTimestamp=False, recalcBBoxes=spec["recalculate_extents"])
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = list(options.layout_features) + EXTRA_FEATURES
    options.name_IDs = ["*"]
    if spec["all_languages"]:
        options.name_languages = ["*"]
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=subset.parse_unicodes(UNICODES))
    subsetter.subset(font)
    rename(font, style, spec)
    font.flavor = "woff2"
    return font


def main():
    if len(sys.argv) != 3 or sys.argv[1] not in FAMILIES:
        sys.exit(f"usage: subset-fonts.py <{'|'.join(FAMILIES)}> <folder with the upstream variable .ttf files>")
    spec = FAMILIES[sys.argv[1]]
    upstream = Path(sys.argv[2])
    out = Path(__file__).resolve().parent.parent / "src" / "fonts"
    for source_name, out_name, style in spec["faces"]:
        target = out / out_name
        make(upstream / source_name, style, spec).save(target)
        print(f"{target.relative_to(out.parent.parent)}: {target.stat().st_size} bytes")


if __name__ == "__main__":
    main()
