"""
Subset the site fonts to what French and English text needs, to stay under
the 120 KB font budget (plan, Section 11).

Sources are the @fontsource packages in node_modules. Output goes to
public/fonts/. Run it again only when the fonts or the ranges below change:

    pip install fonttools brotli
    python scripts/subset-fonts.py
"""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
NM = ROOT / "node_modules"
OUT = ROOT / "public" / "fonts"

# Basic Latin + Latin-1 (all French accents), œ Œ Ÿ, typographic punctuation
# (« » ’ “ ” – — … · and narrow no-break space), € and ™.
UNICODES = (
    "U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+0178,U+02C6,U+02DA,U+02DC,"
    "U+2009,U+200A,U+2010-2014,U+2018-201E,U+2022,U+2026,U+202F,U+2039-203A,"
    "U+20AC,U+2122,U+2190-2193,U+2212"
)

# Display face: only the slice of the variable axes the design uses
# (Expanded widths for headlines, weights from 500 to 900).
ARCHIVO_AXES = {"wdth": (100, 125), "wght": (500, 900)}

JOBS = [
    (
        NM / "@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
        OUT / "archivo-var.woff2",
        ARCHIVO_AXES,
    ),
    (NM / "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2", OUT / "plex-sans-400.woff2", None),
    (NM / "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2", OUT / "plex-sans-500.woff2", None),
    (NM / "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", OUT / "plex-mono-400.woff2", None),
    (NM / "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", OUT / "plex-mono-500.woff2", None),
]


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for src, dst, axes in JOBS:
        font = TTFont(src)
        if axes:
            font = instancer.instantiateVariableFont(font, axes)
        options = subset.Options()
        options.flavor = "woff2"
        options.layout_features = ["kern", "liga", "calt", "locl", "tnum", "case", "ccmp", "mark", "mkmk"]
        options.name_IDs = ["*"]
        options.notdef_outline = True
        subsetter = subset.Subsetter(options)
        subsetter.populate(unicodes=subset.parse_unicodes(UNICODES))
        subsetter.subset(font)
        font.flavor = "woff2"
        font.save(dst)
        size = dst.stat().st_size
        total += size
        print(f"{dst.name:24} {size / 1024:6.1f} KB")
    print(f"{'total':24} {total / 1024:6.1f} KB")


if __name__ == "__main__":
    main()
