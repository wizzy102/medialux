"""
Rebuilds the Medialux logo as clean vector geometry (no original vector exists).

Measurements come from the owner's two traced versions of the logo (website header and
Instagram banner), redrawn as exact geometry: monoline letters with a 26-unit stroke and
round ends, circles for the bowls, and the square-Kufic mark as a rounded square with
its channels cut out, turned 45 degrees. Coordinates are in logo units (viewBox 0 0 950 192).

Outputs:
  src/components/logo/paths.ts   one outline path per letter, for the inline SVG and animation
  public/brand/*.svg             standalone files (light, dark, mark) to hand to the client
  public/favicon.svg             the amber Kufic mark, as on the Instagram profile picture

Run:  pip install fonttools brotli skia-pathops
      python scripts/build-logo.py
"""

from __future__ import annotations

import math
from pathlib import Path as FsPath

import pathops
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = FsPath(__file__).resolve().parent.parent
FONT = ROOT / "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2"

W = 26.0  # letter stroke width
INK, LIGHT, AMBER = "#111111", "#FCFCFC", "#F0A431"
VIEW_W, VIEW_H = 940, 200
TAG_X0, TAG_X1 = 30, 704  # tagline spans under "media" and "lux" (website version)
TAG_BASE, TAG_CAP = 194, 22

# ---------------------------------------------------------------- geometry helpers


def arc(p: pathops.Path, cx, cy, r, a0, a1, move=False):
    """Circular arc by centre and angles (degrees, screen coordinates: y down)."""
    a0r, a1r = math.radians(a0), math.radians(a1)
    if move:
        p.moveTo(cx + r * math.cos(a0r), cy + r * math.sin(a0r))
    n = max(1, math.ceil(abs(a1 - a0) / 90))
    step = (a1r - a0r) / n
    k = 4 / 3 * math.tan(step / 4)
    a = a0r
    for _ in range(n):
        b = a + step
        x0, y0 = cx + r * math.cos(a), cy + r * math.sin(a)
        x3, y3 = cx + r * math.cos(b), cy + r * math.sin(b)
        p.cubicTo(
            x0 - k * r * math.sin(a), y0 + k * r * math.cos(a),
            x3 + k * r * math.sin(b), y3 - k * r * math.cos(b),
            x3, y3,
        )
        a = b


def stroked(build, width=W, cap=pathops.LineCap.ROUND_CAP) -> pathops.Path:
    p = pathops.Path()
    build(p)
    p.stroke(width, cap, pathops.LineJoin.ROUND_JOIN, 4)
    return simplify(p)


def simplify(p: pathops.Path) -> pathops.Path:
    p.convertConicsToQuads()  # round caps come out as conics
    return pathops.simplify(p, fix_winding=True, keep_starting_points=False)


def union(*paths: pathops.Path) -> pathops.Path:
    out = pathops.Path()
    pathops.union(paths, out.getPen())
    return out


def difference(a: pathops.Path, *bs: pathops.Path) -> pathops.Path:
    out = pathops.Path()
    pathops.difference([a], list(bs), out.getPen())
    return out


def intersect(a: pathops.Path, b: pathops.Path) -> pathops.Path:
    out = pathops.Path()
    pathops.intersection([a], [b], out.getPen())
    return out


def rect(x0, y0, x1, y1) -> pathops.Path:
    p = pathops.Path()
    p.moveTo(x0, y0)
    p.lineTo(x1, y0)
    p.lineTo(x1, y1)
    p.lineTo(x0, y1)
    p.close()
    return p


def round_rect(x0, y0, x1, y1, r) -> pathops.Path:
    p = pathops.Path()
    p.moveTo(x0 + r, y0)
    p.lineTo(x1 - r, y0)
    arc(p, x1 - r, y0 + r, r, -90, 0)
    p.lineTo(x1, y1 - r)
    arc(p, x1 - r, y1 - r, r, 0, 90)
    p.lineTo(x0 + r, y1)
    arc(p, x0 + r, y1 - r, r, 90, 180)
    p.lineTo(x0, y0 + r)
    arc(p, x0 + r, y0 + r, r, 180, 270)
    p.close()
    return p


def circle(cx, cy, r) -> pathops.Path:
    p = pathops.Path()
    arc(p, cx, cy, r, 0, 360, move=True)
    p.close()
    return p


def transformed(p: pathops.Path, a, b, c, d, e, f) -> pathops.Path:
    out = pathops.Path()
    p.draw(TransformPen(out.getPen(), (a, b, c, d, e, f)))
    return out


def svg_d(p: pathops.Path) -> str:
    pen = SVGPathPen(None, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    q = pathops.Path()
    p.draw(q.getPen())
    q.convertConicsToQuads()
    q.draw(pen)
    return pen.getCommands()


# ---------------------------------------------------------------- letters
# Shared metrics: x-height 57 -> 157 (round ends overshoot to 156/157), bowl centre y 107,
# bowl centreline radius 37 (outer 50), ascender top 15, baseline 156.

R_BOWL = 37
CY = 107
TOP_X = 70  # stem centreline top at x-height (outer edge 57)
TOP_ASC = 28  # stem centreline top for ascenders (outer edge 15)
BASE = 143  # stem centreline bottom (outer edge 156)


def letter_m():
    def b(p):
        p.moveTo(24.5, TOP_X)
        p.lineTo(24.5, BASE)
        p.moveTo(24.5, 98)
        arc(p, 52.5, 98, 28, 180, 360)
        p.lineTo(80.5, BASE)
        p.moveTo(80.5, 98)
        arc(p, 108.5, 98, 28, 180, 360)
        p.lineTo(136.5, BASE)

    return stroked(b)


def letter_e():
    cx = 210.5
    # Flat (butt) start where the ring meets the bar, round end at the open terminal.
    ring = stroked(lambda p: arc(p, cx, CY, R_BOWL, 0, -325, move=True), cap=pathops.LineCap.BUTT_CAP)
    end = math.radians(-325)
    cap = circle(cx + R_BOWL * math.cos(end), CY + R_BOWL * math.sin(end), W / 2)
    bar = rect(cx - R_BOWL, 97, cx + R_BOWL + W / 2, 117)  # overlaps the ring: no seam
    return union(ring, cap, bar)


def letter_d():
    bowl = stroked(lambda p: (arc(p, 321, CY, R_BOWL, 0, 360, move=True), p.close()))
    stem = stroked(lambda p: (p.moveTo(351.5, TOP_ASC), p.lineTo(351.5, BASE)))
    return union(bowl, stem)


def letter_i():
    return stroked(lambda p: (p.moveTo(393, TOP_X), p.lineTo(393, BASE)))


def letter_i_dot():
    return circle(393, 34, 15.5)


def letter_a():
    bowl = stroked(lambda p: (arc(p, 470, CY, R_BOWL, 0, 360, move=True), p.close()))
    stem = stroked(lambda p: (p.moveTo(502, TOP_X), p.lineTo(502, BASE)))
    return union(bowl, stem)


def letter_l():
    return stroked(lambda p: (p.moveTo(546.5, TOP_ASC), p.lineTo(546.5, BASE)))


def letter_u():
    r = 30.25

    def b(p):
        p.moveTo(590, 71)
        p.lineTo(590, 117)
        arc(p, 590 + r, 117, r, 180, 0)
        p.lineTo(650.5, 71)

    return stroked(b)


def x_strokes():
    # "\" from the x-height down to the tagline baseline (flat cut),
    # "/" from the baseline up to the ascender line (flat cut at y 30).
    back = stroked(lambda p: (p.moveTo(694, 73), p.lineTo(840, 219)))
    back = intersect(back, rect(0, 0, VIEW_W, TAG_BASE))
    fwd = stroked(lambda p: (p.moveTo(687, 149), p.lineTo(840, -4)))
    fwd = intersect(fwd, rect(0, 30, VIEW_W, VIEW_H))
    return back, fwd


# ---------------------------------------------------------------- square-Kufic mark
# Drawn upright on a 687-unit square (measured from the traces), channels cut out,
# then scaled to a 112-unit square and turned -45 degrees around (847, 107).

KUFIC_CHANNELS = [
    (75, 78, 707, 113),  # top channel, open on the right
    (75, 78, 112, 608),  # left vertical channel
    (75, 568, 442, 608),  # bottom channel
    (400, 553, 442, 608),  # bottom notch
    (-20, 188, 112, 233),  # cut through the left band
    (192, 191, 707, 238),  # second channel, open on the right
    (192, 191, 242, 358),  # inner bracket, vertical
    (192, 313, 362, 358),  # inner bracket, horizontal
    (362, 191, 400, 608),  # centre vertical channel
    (362, 313, 607, 358),  # slot
    (400, 433, 707, 478),  # lower channel, open on the right
]
KUFIC_HOLES = [
    (195, 436, 282, 491),
    (487, 558, 532, 608),
    (582, 553, 617, 608),
]


def kufic_mark(cx=847, cy=107, side=112):
    block = round_rect(0, 0, 687, 687, 40)
    cuts = [rect(*c) for c in KUFIC_CHANNELS + KUFIC_HOLES]
    mark = difference(block, *cuts)
    s = side / 687
    ang = math.radians(-45)
    cos, sin = math.cos(ang), math.sin(ang)
    # centre the square on the origin, scale, rotate, move to (cx, cy)
    mark = transformed(mark, 1, 0, 0, 1, -343.5, -343.5)
    mark = transformed(mark, s * cos, s * sin, -s * sin, s * cos, cx, cy)
    return mark


# ---------------------------------------------------------------- lettering (tagline, (R))


class Lettering:
    def __init__(self, wdth=112, wght=800):
        font = TTFont(FONT)
        self.font = instancer.instantiateVariableFont(font, {"wdth": wdth, "wght": wght})
        self.gs = self.font.getGlyphSet()
        self.cmap = self.font.getBestCmap()
        self.upem = self.font["head"].unitsPerEm
        self.cap = self.font["OS/2"].sCapHeight

    def advance(self, ch):
        return self.font["hmtx"][self.cmap[ord(ch)]][0]

    def layout(self, s, x, cap_height, width=None) -> list[tuple[str, float, float]]:
        """(char, x, scale) for each character; tracking stretched so the line fills `width`."""
        scale = cap_height / self.cap
        natural = sum(self.advance(c) for c in s) * scale
        track = 0.0 if width is None or len(s) < 2 else (width - natural) / (len(s) - 1)
        out = []
        for ch in s:
            out.append((ch, x, scale))
            x += self.advance(ch) * scale + track
        return out

    def draw(self, chars, baseline) -> pathops.Path:
        out = pathops.Path()
        pen = out.getPen()
        for ch, x, scale in chars:
            if ch == " ":
                continue
            self.gs[self.cmap[ord(ch)]].draw(TransformPen(pen, (scale, 0, 0, -scale, x, baseline)))
        return simplify(out)


# ---------------------------------------------------------------- build


def main():
    parts: dict[str, pathops.Path] = {
        "l-m": letter_m(),
        "l-e": letter_e(),
        "l-d": letter_d(),
        "l-i": letter_i(),
        "l-i-dot": letter_i_dot(),
        "l-a": letter_a(),
        "l-l": letter_l(),
        "l-u": letter_u(),
    }
    parts["x-back"], parts["x-fwd"] = x_strokes()
    parts["kufic"] = kufic_mark()

    lt = Lettering(wdth=80, wght=760)
    full = "GRAPHISME - IMPRESSION - SIGNALISATION"
    chars = lt.layout(full, TAG_X0, TAG_CAP, width=TAG_X1 - TAG_X0)
    parts["tagline"] = lt.draw(chars, TAG_BASE)
    # Each word on its own too, for the hero animation (same positions).
    i = 0
    for wd in full.split(" "):
        seg = chars[i : i + len(wd)]
        i += len(wd) + 1
        if wd != "-":
            parts[f"tag-{wd.lower()}"] = lt.draw(seg, TAG_BASE)
    parts["tag-dashes"] = lt.draw([c for c in chars if c[0] == "-"], TAG_BASE)
    parts["reg"] = lt.draw(lt.layout("®", 877, 13), 181)
    print(f"tagline tracking: {chars[1][1] - chars[0][1] - lt.advance('G') * chars[0][2]:.2f} units")

    d = {k: svg_d(v) for k, v in parts.items()}

    # ---- TypeScript module for the site
    ts = ROOT / "src/components/logo/paths.ts"
    ts.parent.mkdir(parents=True, exist_ok=True)
    lines = [
        "// GENERATED by scripts/build-logo.py. Do not edit by hand.",
        f"export const LOGO_VIEWBOX = '0 0 {VIEW_W} {VIEW_H}';",
        "export const logoPaths = {",
    ]
    for k, v in d.items():
        lines.append(f"  '{k}': '{v}',")
    lines.append("} as const;")
    lines.append("export type LogoPart = keyof typeof logoPaths;")
    ts.write_text("\n".join(lines) + "\n", encoding="utf-8")

    # ---- standalone SVG files
    media = ["l-m", "l-e", "l-d", "l-i", "l-a"]
    amber = ["l-i-dot", "l-l", "l-u", "x-back", "x-fwd", "tagline"]

    def svg(fg, bg=None, with_tagline=True):
        body = []
        if bg:
            body.append(f'<rect width="{VIEW_W}" height="{VIEW_H}" fill="{bg}"/>')
        body += [f'<path d="{d[k]}" fill="{fg}"/>' for k in media + ["kufic", "reg"]]
        body += [f'<path d="{d[k]}" fill="{AMBER}"/>' for k in amber if with_tagline or k != "tagline"]
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VIEW_W} {VIEW_H}" '
            f'width="{VIEW_W}" height="{VIEW_H}" role="img" aria-label="Medialux">'
            + "".join(body)
            + "</svg>\n"
        )

    brand = ROOT / "public/brand"
    brand.mkdir(parents=True, exist_ok=True)
    (brand / "medialux-logo-light.svg").write_text(svg(INK), encoding="utf-8")
    (brand / "medialux-logo-dark.svg").write_text(svg(LIGHT, bg="#000000"), encoding="utf-8")

    # Mark alone (amber), square viewBox around (847, 107)
    def mark_svg(bg=None, pad=10):
        half = 80 + pad
        box = f"{847 - half} {107 - half} {2 * half} {2 * half}"
        bgrect = f'<rect x="{847 - half}" y="{107 - half}" width="{2 * half}" height="{2 * half}" fill="{bg}"/>' if bg else ""
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}">{bgrect}'
            f'<path d="{d["kufic"]}" fill="{AMBER}"/></svg>\n'
        )

    (brand / "medialux-mark-amber.svg").write_text(mark_svg(), encoding="utf-8")
    (ROOT / "public/favicon.svg").write_text(mark_svg(bg=INK, pad=4), encoding="utf-8")
    print("Wrote", ts.relative_to(ROOT), "and public/brand/*.svg, public/favicon.svg")
    for k, v in parts.items():
        b = v.bounds
        print(f"  {k:16} bounds {tuple(round(n, 1) for n in b)}")


if __name__ == "__main__":
    main()
