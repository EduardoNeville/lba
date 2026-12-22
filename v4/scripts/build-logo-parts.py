#!/usr/bin/env python3
"""Generate src/assets/logoParts.ts by dissecting the LBA lockup into clean glyphs.

The brand lockup uses two typefaces:
  - LBA monogram: Cormorant Garamond Regular (400), Open Font License.
  - LEGAL BOUTIQUE ADVISERS wordmark: The Seasons Light (My Creative Land).

The font files are not shipped with the site. Point the two environment variables at
local copies to regenerate; the generated module already contains every outline the
app needs:
  CORMORANT_GARAMOND_TTF=/path/to/CormorantGaramond-Regular.ttf \
  THE_SEASONS_LIGHT_TTF=/path/to/The-Seasons-Light.ttf \
  python3 scripts/build-logo-parts.py

Monogram glyph positions and baselines are fitted to the traced artwork in
src/assets/logo-lba.svg (pixel IoU about 0.91 at the trace resolution). Wordmark
components are anchored to the traced outer contour bounds so the reassembled
lockup matches the original spacing.
"""

import json
import math
import os
import re
from pathlib import Path

from fontTools.pens.basePen import BasePen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "src/assets/logo-lba.svg"
OUTPUT = ROOT / "src/assets/logoParts.ts"

CORMORANT = Path(os.environ.get("CORMORANT_GARAMOND_TTF", "/tmp/fontcheck/Cormorant+Garamond-400.ttf"))
SEASONS = Path(os.environ.get("THE_SEASONS_LIGHT_TTF", "/tmp/fontcheck/TheSeasons-Light.ttf"))

COMPONENT_CHARS = ["LE", "G", "AL", "BO", "UTI", "Q", "UE", "AD", "VI", "S", "E", "R", "S"]
WORDS = ["LEGAL", "BOUTIQUE", "ADVISERS"]

# Traced lockup in viewBox space (289 625 1474 472).
LOGO_VIEWBOX = "289 625 1474 472"
# Extra room around the lockup for the dissent (dissect) state.
DISSECT_VIEWBOX = "76 590 1900 537"

# Monogram placement (Cormorant Garamond 400): scale, baselines and pen origins in viewBox units.
MONO_SCALE = 0.42626
MONO = {
    "L": {"pen": 754.14, "baseline": 909.92, "dissect": -90},
    "B": {"pen": 904.31, "baseline": 906.72, "dissect": 0},
    "A": {"pen": 1045.14, "baseline": 906.72, "dissect": 112},
}

# Dissect layout: each glyph keeps its full outline and is placed with clean gaps.
DISSECT_GAP = 12
DISSECT_WORD_GAP = 48
DISSECT_CENTER = 1026.0

# Wordmark placement (The Seasons Light) in viewBox units.
WORD_SCALE = 0.13429
WORD_BASELINE = 1065.0


class SamplePen(BasePen):
    """Collects sampled subpath polygons from an SVG path."""

    def __init__(self):
        super().__init__(None)
        self.subpaths = []
        self.pts = []
        self.cur = (0.0, 0.0)
        self.start = (0.0, 0.0)
        self.prev_ctrl = None

    def _moveTo(self, pt):
        if self.pts:
            self.subpaths.append(self.pts)
        self.pts = [(pt[0], pt[1])]
        self.cur = pt
        self.start = pt

    def _lineTo(self, pt):
        self.pts.append((pt[0], pt[1]))
        self.cur = pt

    def _curveToOne(self, pt1, pt2, pt3):
        x0, y0 = self.cur
        for k in range(1, 25):
            t = k / 24
            u = 1 - t
            x = u**3 * x0 + 3 * u * u * t * pt1[0] + 3 * u * t * t * pt2[0] + t**3 * pt3[0]
            y = u**3 * y0 + 3 * u * u * t * pt1[1] + 3 * u * t * t * pt2[1] + t**3 * pt3[1]
            self.pts.append((x, y))
        self.cur = pt3

    def _qCurveToOne(self, pt1, pt2):
        x0, y0 = self.cur
        for k in range(1, 17):
            t = k / 16
            u = 1 - t
            x = u * u * x0 + 2 * u * t * pt1[0] + t * t * pt2[0]
            y = u * u * y0 + 2 * u * t * pt1[1] + t * t * pt2[1]
            self.pts.append((x, y))
        self.cur = pt2

    def _closePath(self):
        if self.pts:
            self.subpaths.append(self.pts)
            self.pts = []
        self.cur = self.start

    def _endPath(self):
        if self.pts:
            self.subpaths.append(self.pts)
            self.pts = []


def polygon_area(points):
    area = 0.0
    n = len(points)
    for i in range(n):
        x1, y1 = points[i]
        x2, y2 = points[(i + 1) % n]
        area += x1 * y2 - x2 * y1
    return abs(area) / 2


def point_in_polygon(point, points):
    x, y = point
    inside = False
    n = len(points)
    j = n - 1
    for i in range(n):
        xi, yi = points[i]
        xj, yj = points[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi + 1e-12) + xi:
            inside = not inside
        j = i
    return inside


def bbox(points):
    xs = [p[0] for p in points]
    ys = [p[1] for p in points]
    return (min(xs), min(ys), max(xs), max(ys))


def traced_roots():
    """Parse logo-lba.svg and return outer-contour boxes in viewBox coordinates."""
    svg = SOURCE.read_text(encoding="utf-8")
    path_ds = re.findall(r'<path d="([^"]+)"', svg)
    if not path_ds:
        raise SystemExit("No paths found in logo-lba.svg")
    subs = []
    for d in path_ds:
        pen = SamplePen()
        parse_path(d, pen)
        for pts in pen.subpaths:
            if len(pts) < 3:
                continue
            # potrace transform: translate(0, 2000) scale(0.1, -0.1)
            vb_pts = [(x * 0.1, 2000.0 - y * 0.1) for x, y in pts]
            area = polygon_area(vb_pts)
            if area <= 0:
                continue
            subs.append({"pts": vb_pts, "area": area, "box": bbox(vb_pts)})
    canvas = max(subs, key=lambda s: s["area"])
    rest = [s for s in subs if s is not canvas]
    roots = []
    for idx, sub in enumerate(rest):
        contained = False
        for jdx, other in enumerate(rest):
            if idx == jdx or other["area"] <= sub["area"]:
                continue
            if point_in_polygon(sub["pts"][0], other["pts"]):
                contained = True
                break
        if not contained:
            roots.append(sub)
    roots.sort(key=lambda s: s["box"][0])
    return roots


def glyph_path_outline(font, ch, scale, pen_x, baseline):
    glyph_set = font.getGlyphSet()
    name = font.getBestCmap()[ord(ch)]
    svg_pen = SVGPathPen(glyph_set, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    # font coordinates (y up) -> viewBox coordinates (y down)
    transform_pen = TransformPen(svg_pen, (scale, 0, 0, -scale, pen_x, baseline))
    glyph_set[name].draw(transform_pen)
    glyph = font["glyf"][name]
    box = {
        "x0": round(pen_x + glyph.xMin * scale, 2),
        "y0": round(baseline - glyph.yMax * scale, 2),
        "x1": round(pen_x + glyph.xMax * scale, 2),
        "y1": round(baseline - glyph.yMin * scale, 2),
    }
    return svg_pen.getCommands(), box, glyph, pen_x + font["hmtx"][name][0] * scale


def build():
    if not CORMORANT.exists():
        raise SystemExit(f"Cormorant Garamond font not found: {CORMORANT}")
    if not SEASONS.exists():
        raise SystemExit(f"The Seasons Light font not found: {SEASONS}")

    cormorant = TTFont(str(CORMORANT))
    seasons = TTFont(str(SEASONS))

    roots = traced_roots()
    mono_roots = [r for r in roots if r["box"][3] < 930]
    word_roots = [r for r in roots if r["box"][3] >= 930]
    if len(mono_roots) != 1:
        raise SystemExit(f"expected 1 monogram root, found {len(mono_roots)}")
    if len(word_roots) != len(COMPONENT_CHARS):
        raise SystemExit(f"expected {len(COMPONENT_CHARS)} word roots, found {len(word_roots)}")

    glyphs = []

    # Monogram: Cormorant Garamond Regular, fitted to the traced ligature.
    for idx, ch in enumerate("LBA"):
        spec = MONO[ch]
        d, box, _, _ = glyph_path_outline(cormorant, ch, MONO_SCALE, spec["pen"], spec["baseline"])
        glyphs.append(
            {
                "id": f"mono-{ch.lower()}",
                "char": ch,
                "group": "monogram",
                "index": idx,
                "bbox": box,
                "dissectDx": spec["dissect"],
                "d": d,
            }
        )

    # Wordmark: The Seasons Light, per traced outer contour bounds.
    word_lengths = [len(w) for w in WORDS]
    word_starts = []
    cursor = 0
    for length in word_lengths:
        word_starts.append(cursor)
        cursor += length

    reading_index = len("LBA")
    wordmark_index = 0
    for comp_index, (root, comp_chars) in enumerate(zip(word_roots, COMPONENT_CHARS)):
        x0, _, x1, _ = root["box"]
        metrics = []
        for ch in comp_chars:
            name = seasons.getBestCmap()[ord(ch)]
            glyph = seasons["glyf"][name]
            metrics.append(
                {
                    "ch": ch,
                    "xMin": glyph.xMin,
                    "xMax": glyph.xMax,
                    "advance": seasons["hmtx"][name][0],
                }
            )
        if len(metrics) == 1:
            m = metrics[0]
            pen_vb = (x0 + x1) / 2 - WORD_SCALE * (m["xMin"] + m["xMax"]) / 2
            pens = [pen_vb]
        else:
            m0 = metrics[0]
            pen0 = x0 - WORD_SCALE * m0["xMin"]
            cum = [0.0]
            for m in metrics[:-1]:
                cum.append(cum[-1] + m["advance"] * WORD_SCALE)
            natural_last_right = pen0 + cum[-1] + WORD_SCALE * metrics[-1]["xMax"]
            gap = (x1 - natural_last_right) / (len(metrics) - 1)
            pens = [pen0 + cum[k] + k * gap for k in range(len(metrics))]

        # Determine word index and index inside the word from the component chars.
        word_index = 0
        letters_before = 0
        for wi, w in enumerate(WORDS):
            if wordmark_index < word_starts[wi] + len(w):
                word_index = wi
                letters_before = word_starts[wi]
                break
        word = WORDS[word_index]

        for k, (m, pen_vb) in enumerate(zip(metrics, pens)):
            ch = m["ch"]
            d, box, _, _ = glyph_path_outline(seasons, ch, WORD_SCALE, pen_vb, WORD_BASELINE)
            idx_in_word = wordmark_index - letters_before
            glyphs.append(
                {
                    "id": f"word-{word.lower()}-{idx_in_word}-{ch.lower()}",
                    "char": ch,
                    "group": "word",
                    "word": word,
                    "wordIndex": word_index,
                    "wordmarkIndex": wordmark_index,
                    "index": reading_index,
                    "bbox": box,
                    "d": d,
                }
            )
            reading_index += 1
            wordmark_index += 1

    if wordmark_index != len("LEGALBOUTIQUEADVISERS"):
        raise SystemExit(f"wordmark glyph count mismatch: {wordmark_index}")

    # Dissect offsets for the wordmark: lay the 21 full glyphs out left to right with
    # even letter gaps and larger word gaps, centred on the lockup, then record each
    # glyph's shift from its resting position.
    word_glyphs = [g for g in glyphs if g["group"] == "word"]
    widths = [g["bbox"]["x1"] - g["bbox"]["x0"] for g in word_glyphs]
    total = sum(widths)
    for i in range(len(word_glyphs)):
        same_word_next = (
            i + 1 < len(word_glyphs) and word_glyphs[i + 1]["wordIndex"] == word_glyphs[i]["wordIndex"]
        )
        if i + 1 < len(word_glyphs):
            total += DISSECT_GAP if same_word_next else DISSECT_WORD_GAP
    cursor = DISSECT_CENTER - total / 2
    for i, g in enumerate(word_glyphs):
        g["dissectDx"] = round(cursor - g["bbox"]["x0"], 2)
        cursor += widths[i]
        if i + 1 < len(word_glyphs):
            same_word_next = word_glyphs[i + 1]["wordIndex"] == g["wordIndex"]
            cursor += DISSECT_GAP if same_word_next else DISSECT_WORD_GAP
    print(
        "dissect layout width",
        round(total, 1),
        "word bounds",
        round(DISSECT_CENTER - total / 2, 1),
        round(DISSECT_CENTER + total / 2, 1),
    )

    def ts_json(obj):
        return json.dumps(obj, ensure_ascii=False, indent=2)

    out = []
    out.append("// Generated by scripts/build-logo-parts.py. Do not edit by hand.")
    out.append("// Lockup typefaces: Cormorant Garamond Regular (LBA monogram) and The Seasons Light")
    out.append("// (LEGAL BOUTIQUE ADVISERS). Font files are not shipped; every outline needed by the")
    out.append("// animated logo is embedded below as viewBox-space SVG path data.")
    out.append("")
    out.append(f"export const LOGO_VIEWBOX = {json.dumps(LOGO_VIEWBOX)}")
    out.append(f"export const LOGO_DISSECT_VIEWBOX = {json.dumps(DISSECT_VIEWBOX)}")
    out.append("export const LOGO_FONTS = {")
    out.append("  monogram: 'Cormorant Garamond',")
    out.append("  wordmark: 'The Seasons Light',")
    out.append("} as const")
    out.append("")
    out.append("export type LogoGlyphGroup = 'monogram' | 'word'")
    out.append("export type LogoBox = { x0: number; y0: number; x1: number; y1: number }")
    out.append("export type LogoGlyph = {")
    out.append("  id: string")
    out.append("  char: string")
    out.append("  group: LogoGlyphGroup")
    out.append("  word?: string")
    out.append("  wordIndex?: number")
    out.append("  wordmarkIndex?: number")
    out.append("  index: number")
    out.append("  bbox: LogoBox")
    out.append("  dissectDx: number")
    out.append("  d: string")
    out.append("}")
    out.append("")
    out.append(f"export const LOGO_WORDS = {json.dumps(WORDS)} as const")
    out.append("")
    out.append("export const LOGO_GLYPHS: readonly LogoGlyph[] = [")
    for g in glyphs:
        out.append("  {")
        out.append(f"    id: {json.dumps(g['id'])},")
        out.append(f"    char: {json.dumps(g['char'])},")
        out.append(f"    group: {json.dumps(g['group'])},")
        if "word" in g:
            out.append(f"    word: {json.dumps(g['word'])},")
        if "wordIndex" in g:
            out.append(f"    wordIndex: {g['wordIndex']},")
        if "wordmarkIndex" in g:
            out.append(f"    wordmarkIndex: {g['wordmarkIndex']},")
        out.append(f"    index: {g['index']},")
        out.append(f"    bbox: {json.dumps(g['bbox'])},")
        out.append(f"    dissectDx: {g['dissectDx']},")
        out.append(f"    d: {json.dumps(g['d'])},")
        out.append("  },")
    out.append("]")
    out.append("")

    OUTPUT.write_text("\n".join(out), encoding="utf-8")
    print(
        f"wrote {OUTPUT.relative_to(ROOT)}: {len(glyphs)} glyphs "
        f"({sum(1 for g in glyphs if g['group'] == 'monogram')} monogram, "
        f"{sum(1 for g in glyphs if g['group'] == 'word')} wordmark)"
    )
    print("wordmark components:", [c[0] for c in zip(COMPONENT_CHARS, [r['box'] for r in word_roots])])


if __name__ == "__main__":
    build()
