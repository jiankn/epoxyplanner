"""Render Epoxy Planner motion lessons with generated materials and geometry.
Run from repo root, with numpy, opencv-python-headless, Pillow and imageio-ffmpeg.
python scripts/render-lessons.py river   # omit the slug for all films
"""

import json, math, os, subprocess, sys, time
from pathlib import Path
from functools import lru_cache
import numpy as np
import cv2
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont

cv2.setNumThreads(2)
OUT = Path("src/assets/lessons")
OUT.mkdir(exist_ok=True)
TEMP = Path(os.getenv("TEMP", "/tmp")) / "epoxy-render"
TEMP.mkdir(exist_ok=True)
LESSONS = json.loads(Path("src/data/lessons.json").read_text(encoding="utf8"))
W, H, FPS, SECONDS = 1920, 1080, 30, 8
INK, BLUE, TEAL, PAPER, FOG, WHITE = (
    "#0d2041",
    "#1248ee",
    "#00887a",
    "#f3f7fc",
    "#d4e1f1",
    "#ffffff",
)
BLACK, AQUA, LIME, AMBER = "#06142d", "#18ceb9", "#89ffe0", "#ffb35f"


@lru_cache(None)
def font(pt, bold=True):
    return ImageFont.truetype(
        os.getenv("EP_FONT_BOLD" if bold else "EP_FONT", "segoeuib.ttf" if bold else "segoeui.ttf"),
        pt,
    )


def text(x, y, s, pt=44, fill=INK, width=1920, bold=True, anchor="mm"):
    s = str(s)
    while font(pt, bold).getlength(s) > width and pt > 24:
        pt -= 1
    dr.text((x, y), s, fill, font(pt, bold), anchor=anchor)


def line(points, fill=INK, w=4):
    dr.line([(round(x), round(y)) for x, y in points], fill, width=w, joint="curve")


def poly(points, fill, edge=None, w=2):
    dr.polygon([(round(x), round(y)) for x, y in points], fill)
    if edge:
        line([*points, points[0]], edge, w)


def box(x, y, w, h, fill, r=12, edge=None, lw=2):
    if w >= 1 and h >= 1:
        dr.rounded_rectangle(
            (x, y, x + w, y + h), min(w / 2, h / 2, r), fill, outline=edge, width=lw
        )


def oval(x, y, w, h, fill, edge=None, lw=2):
    if w > 0 and h > 0:
        dr.ellipse((x - w, y - h, x + w, y + h), fill, outline=edge, width=lw)


def badge(x, y, s, bg=INK, color=WHITE, pt=43):
    width = font(pt).getlength(s) + 42
    box(x - width / 2, y - pt * 0.76, width, pt * 1.58, bg, pt * 0.35)
    text(x, y - 2, s, pt, color)


def caption(s):
    parts = s.split()
    if font(69).getlength(s) < 1770:
        text(960, 931, s, 69, WHITE, 1770)
        return
    k = min(
        range(1, len(parts)),
        key=lambda k: max(font(66).getlength(" ".join(t)) for t in [parts[:k], parts[k:]]),
    )
    for i, words in enumerate([parts[:k], parts[k:]]):
        text(960, 891 + i * 75, " ".join(words), 66, WHITE, 1770)


def smooth(t):
    return (1 - math.cos(math.pi * max(0, min(t, 1)))) / 2


def chrome(key, j, heading, subtitle, poster=False):
    global im, dr
    im = Image.new("RGB", (W, H), PAPER)
    dr = ImageDraw.Draw(im)
    es = key == "cobertura"
    # Header stays unlocked from the engineering drawing.
    box(0, 0, W, 148, WHITE, 0)
    for n in range(3):
        x = 54 + 20 * n
        poly([(x, 98), (x + 19, 50), (x + 32, 50), (x + 13, 98)], BLUE if n < 2 else TEAL)
    text(152, 71, "EPOXY PLANNER", 34, INK, 295, True, "lm")
    line([(471, 39), (471, 109)], FOG, 3)
    text(511, 68, heading, 68, INK, 1180, True, "lm")
    if not poster:
        text(1858, 72, f"0{j+1} / 04", 39, BLUE, 142, True, "rm")
    box(0, 818, W, H - 818, INK, 0)
    caption(subtitle)
    if not poster:
        for i in range(4):
            box(0 + 481 * i, 1066, 476, 14, AQUA if i < j else "#355170", 0)


def notes(title, rows):
    box(1254, 198, 613, 570, WHITE, 28, "#d7e4f2", 3)
    text(1300, 262, title, 37, BLUE, 525, True, "lm")
    line([(1300, 312), (1820, 312)], FOG, 3)
    for i, (label, value) in enumerate(rows):
        y = 354 + i * 134
        text(1300, y, label, 39, "#425773", 520, False, "lm")
        text(1300, y + 65, value, 59, TEAL if i == len(rows) - 1 else INK, 524, True, "lm")


def to8(a):
    return np.clip(a, 0, 255).astype(np.uint8)


@lru_cache(None)
def walnut():
    rng = np.random.default_rng(411)
    h, w = 500, 1200
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)

    def noise(hh, ww):
        return cv2.resize(
            rng.normal(size=(hh, ww)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC
        )

    d = (
        y
        + 6 * np.sin(x * 0.011 + np.cos(0.022 * y))
        + 18 * np.sin(x * 0.003 + 0.009 * y)
        + noise(7, 6) * 3
        + noise(39, 21) * 0.6
    )
    knot = np.zeros_like(x)
    for u, v in [(243, 107), (856, 337), (592, 405), (1067, 71), (120, 443)]:
        dist = np.hypot((x - u) / 2.1, y - v)
        d += 20 * np.tanh((y - v) * 0.08) * np.exp(-(dist**2) / 2700)
        knot += np.exp(-(dist**2) / 170) * (1 + 0.2 * np.cos(dist * 1.4))
    grain = np.cos(0.62 * d + np.sin(d * 0.119) * 1.9)
    pore = cv2.remap(noise(750, 95), x, d, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    tone = (
        30 * np.sin(0.062 * d)
        + 9 * np.sin(0.33 * d)
        + 5 * grain
        - 10 * np.maximum(0, grain) ** 7
        + 13 * pore
        + noise(h, w) * 6
        + noise(85, 4) * 4
        - knot * 74
    )
    tone += 14 * np.cos(x * 0.003 + y * 0.003)
    board = to8(np.dstack([156 + tone, 88 + 0.81 * tone, 42 + 0.46 * tone]))
    board = cv2.GaussianBlur(board, (3, 3), 0.48)
    band = 130 + np.sin(0.03 * x + 0.1 * y) * 11 + noise(27, 6) * 8 + noise(175, 15) * 3
    shimmer = 110 * np.exp(-(((x + 0.8 * y - 740) / 106) ** 2)) + 30 * np.exp(
        -(((x + y - 1150) / 100) ** 2)
    )
    resin = to8(np.dstack([12 + 0.7 * shimmer, band + shimmer, band + 35 + shimmer]))
    return board, resin


def texture(tex, dest, outline):
    q = np.float32(dest)
    x0, y0, w, h = cv2.boundingRect(q)
    corners = np.float32(
        [[0, 0], [tex.shape[1] - 1, 0], [tex.shape[1] - 1, tex.shape[0] - 1], [0, tex.shape[0] - 1]]
    )
    m = cv2.getPerspectiveTransform(corners, q - np.float32([x0, y0]))
    patch = cv2.warpPerspective(
        tex, m, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE
    )
    mask = np.zeros((h, w), np.uint8)
    cv2.fillPoly(mask, [np.int32(np.array(outline) - [x0, y0])], 255, lineType=cv2.LINE_AA)
    im.paste(Image.fromarray(patch), (x0, y0), Image.fromarray(mask))


def river(j, t, poster):
    board, resin = walnut()
    angle = [
        -15 + 13 * smooth(t / 0.55),
        -2 + 2 * smooth(t / 0.18),
        -9 * smooth(t / 0.45),
        -9 + 18 * smooth(t / 0.65),
    ][j]
    elevation = [
        42 + 27 * smooth(t / 0.55),
        69 + 14 * smooth(t / 0.18),
        83 - 44 * smooth(t / 0.45),
        39 + 9 * smooth(t / 0.65),
    ][j]
    if poster:
        angle, elevation = -9, 50
    yaw, el = map(math.radians, (angle, elevation))
    co, si = math.cos(yaw), math.sin(yaw)

    def p(x, y, z=0):
        x -= 36
        return (
            625 + 14.1 * (x * co - y * si),
            492 + 14.1 * ((x * si + y * co) * math.sin(el) - z * math.cos(el)),
        )

    def corners(z):
        return [p(x, y, z) for x, y in [(0, -15), (72, -15), (72, 15), (0, 15)]]

    u = np.linspace(0, 72, 241)
    # Live edges. At the three measured centers, widths are exactly 3, 5 and 7 in.
    center = np.sin(u * 0.23) * 1.25 + np.sin(u * 0.51) * 0.42 + np.sin(u * 1.24) * 0.12
    width = (
        2
        + u / 12
        + (np.sin((u - 12) * np.pi / 12) * (0.55 * np.sin(u * 0.43) + 0.35 * np.cos(1.4 * u)))
    )
    northern, southern = center - width / 2, center + width / 2

    def edge(ys, z):
        return [p(x, y, z) for x, y in zip(u, ys)]

    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).polygon([(x + 8, y + 22) for x, y in corners(-3)], 94)
    from PIL import ImageFilter

    im.paste("#163453", (0, 0, W, H), shadow.filter(ImageFilter.BoxBlur(17)))
    level = 0 if j < 2 else smooth((t - 0.09) / 0.65) if j == 2 else 1
    if poster:
        level = 1
    poly(corners(-3), "#73889f")
    poly(edge(northern, 0) + edge(northern, -3)[::-1], "#613417")
    poly(edge(southern, 0) + edge(southern, -3)[::-1], "#613417")
    if level > 0:
        z = -3 + 3 * level
        outline = edge(northern, z) + edge(southern, z)[::-1]
        texture(cv2.addWeighted(resin, 0.82, board, 0.18, 0), corners(z), outline)
        for ys in [northern, southern]:
            line(edge(ys, z), "#88eafe", 2)
        for n in [0, -1]:
            x = u[n]
            poly(
                [
                    p(x, northern[n], z),
                    p(x, southern[n], z),
                    p(x, southern[n], -3),
                    p(x, northern[n], -3),
                ],
                "#056789",
            )
    for front in [False, True]:
        outer = 15 if front else -15
        ys = southern if front else northern
        for n in [0, -1]:
            x = u[n]
            poly([p(x, outer, 0), p(x, ys[n], 0), p(x, ys[n], -3), p(x, outer, -3)], "#805132")
            for z in [0.5, 1, 1.7, 2.5]:
                line([p(x, outer, -z), p(x, ys[n], -z)], "#65391d", 2)
        if front:
            poly([p(0, 15, 0), p(72, 15, 0), p(72, 15, -3), p(0, 15, -3)], "#6c3b20")
            for z in [0.25, 0.75, 1.25, 1.4, 1.95, 2.5]:
                line([p(x, 15, -z + math.sin(x * 0.32) * 0.08) for x in range(73)], "#895332", 2)
        texture(board, corners(0), [p(0, outer), p(72, outer)] + edge(ys, 0)[::-1])
        line(edge(ys, 0), "#edc08e", 2)
    if j < 2 or poster:
        for x in [0, 24, 48, 72]:
            line([p(x, -15), p(x, 15)], WHITE, 3)
        for i, x in enumerate([12, 36, 60]):
            if j == 0 and not poster:
                badge(*p(x, 8), "24 in", pt=44)
            else:
                k = [40, 120, 200][i]
                a, b = p(x, northern[k]), p(x, southern[k])
                line([a, b], WHITE, 5)
                for xx, yy in [a, b]:
                    line([(xx - 14, yy), (xx + 14, yy)], WHITE, 4)
                badge(*p(x, -9), f"{2*i+3} in", pt=44)
    elif j == 2:
        badge(615, 752, "3 in depth", pt=42)
    else:
        badge(617, 752, "5.14 US gal", TEAL, pt=47)
    notes(
        ["EQUAL LENGTHS", "WIDTH SAMPLES", "CHANNEL VOLUME", "MIXED YIELD"][j],
        [
            [("Table length", "72 in"), ("Equal runs", "3"), ("Each run", "72 ÷ 3 = 24 in")],
            [
                ("Add widths", "3 + 5 + 7 = 15 in"),
                ("Average width", "15 ÷ 3 = 5 in"),
                ("Surface area", "72 × 5 = 360 in²"),
            ],
            [
                ("Area × depth", "360 in² × 3 in"),
                ("Estimated volume", "1,080 in³"),
                ("1 US gal = 231 in³", "≈ 4.68 US gal"),
            ],
            [
                ("With 10% extra", "≈ 5.14 US gal"),
                ("Kit size", "1.5 US gal"),
                ("Buy 4 kits", "6 US gal total"),
            ],
        ][j],
    )


def garage(j, t):
    # Ortho cutaway of a two-bay garage. A and B cover the same whole slab.
    a = math.radians(-15 + 6 * smooth(t / 0.52) if j == 0 else -9)

    def p(x, y, z=0):
        x -= 10
        y -= 10
        return (
            611 + 39 * (x * math.cos(a) - y * math.sin(a)),
            602 + 14.8 * (x * math.sin(a) + y * math.cos(a)) - 34 * z,
        )

    def face(x1, y1, x2, y2, z, fill, edge=None):
        poly([p(x1, y1, z), p(x2, y1, z), p(x2, y2, z), p(x1, y2, z)], fill, edge)

    def wall(x, y, u, v, z, h, fill, edge=None, w=2):
        poly([p(x, y, z), p(u, v, z), p(u, v, h), p(x, y, h)], fill, edge, w)

    face(0, 0, 20, 20, 0, "#b7c6d7")
    wall(0, 20, 20, 20, 0, -0.55, "#7288a4")
    wall(20, 20, 20, 0, 0, -0.55, "#8da2b8")
    wall(0, 0, 20, 0, 0, 7.4, "#fefeff", "#a4b6cc")
    wall(0, 0, 0, 20, 0, 7.4, "#e0e9f5", "#8fa6bf")
    wall(0, 0, 0, 20, 0, 0.45, "#556b8a")
    wall(0, 0, 20, 0, 7.2, 7.6, INK)
    wall(0, 0, 0, 20, 7.2, 7.6, "#274769")
    for x in [1, 10.5]:
        wall(x, 0, x + 8.5, 0, 0, 6.75, "#aebed2", INK, 5)
        for y in range(4):
            wall(x + 0.12, 0, x + 8.38, 0, 0.12 + y * 1.64, 1.57 + y * 1.64, "#e3eaf6")
        for i in range(4):
            wall(x + 0.5 + i * 2, 0, x + 2 + i * 2, 0, 5.2, 6.3, "#406994", WHITE)
    for i in range(4):
        for n in range(4):
            face(i * 5 + 0.04, n * 5 + 0.04, i * 5 + 4.96, n * 5 + 4.96, 0.01, "#dce3ef", "#a7b5c9")
    if j == 0:
        f = smooth(t / 0.63)
        if f > 0:
            face(0, 0, 20, 20 * f, 0.03, BLUE)
        badge(*p(10, 10), "400 ft²", INK, pt=55)
        badge(*p(8, 19), "20 ft", WHITE, INK, 40)
        badge(*p(20, 10), "20 ft", WHITE, INK, 40)
    else:
        # Move to a projected pair of quotation sheets on the same site.
        f = smooth(t / 0.65)
        cost = 2100 + (0 if j == 1 else (200 * f if j == 2 else 200 + 150 * f))
        for idx, (key, val, colour) in enumerate([("A", 2300, BLUE), ("B", cost, TEAL)]):
            y = 470 + 145 * idx
            box(180, y, 860, 122, WHITE, 21, "#d1deed")
            text(239, y + 41, key, 49, INK)
            box(300, y + 28, 450, 36, FOG, 5)
            qty = min(val, 2100 if idx else 2300)
            box(300, y + 28, 450 * qty / 2500 * (f if j == 1 else 1), 36, colour, 5)
            if idx == 1 and val > 2100:
                box(300 + 450 * 2100 / 2500, y + 28, 450 * (val - 2100) / 2500, 36, AMBER, 4)
            text(
                307,
                y + 89,
                (
                    "Prep included"
                    if idx == 0
                    else ("Prep missing" if j == 1 else "Prep +$" + str(round(cost - 2100)))
                ),
                34,
                INK,
                430,
                False,
                "lm",
            )
            text(1000, y + 57, f"${round(val):,}", 54, INK, 242, True, "rm")
    notes(
        ["FLOOR AREA", "QUOTED TOTALS", "PREP ALLOWANCE", "SAME WORK"][j],
        [
            [
                ("Length × width", "20 ft × 20 ft"),
                ("Area", "400 ft²"),
                ("Check both bids", "Prep included?"),
            ],
            [("Bid A", "$2,300"), ("Bid B", "$2,100"), ("Initial gap", "$200")],
            [("B plus prep", "$2,100 + $200"), ("Revised total", "$2,300"), ("Price gap", "$0")],
            [
                ("B plus prep", "$2,100 + $350"),
                ("Revised total", "$2,450"),
                ("Choose A and save", "$150"),
            ],
        ][j],
    )


def cylinder(x, y, r, h, pct, blue=True):
    # Equal-section graduated vessels. Fill height is proportional to volume.
    tone, edge, surface = (
        ("#2d83e6", "#1355bd", "#92ddff") if blue else ("#0ba393", "#00847c", "#82efd7")
    )
    depth = r * 0.22
    oval(x, y + 18, r * 1.14, depth * 1.22, "#d0ddec")
    oval(x, y, r, depth, "#d3e6f6", "#749bc0", 4)
    box(x - r, y - h, 2 * r, h, "#e5f0fd", 0)
    for sign in [-1, 1]:
        line([(x + sign * r, y - h), (x + sign * r, y)], "#749bc0", 4)
    if pct > 0:
        top = y - pct * h
        oval(x, y, r - 5, depth, tone, edge, 3)
        box(x - r + 5, top, 2 * r - 10, pct * h, tone, 0)
        box(x + r * 0.50, top, r * 0.29, pct * h, edge, 0)
        oval(x, top, r - 5, depth, surface, edge, 3)
    line([(x - 0.81 * r, y - h + depth), (x - 0.81 * r, y - 3)], WHITE, 8)
    line([(x - 0.72 * r, y - h + depth), (x - 0.72 * r, y - 3)], WHITE, 3)
    for m in range(1, 10):
        yy = y - m * h / 10
        line([(x + r * 0.47, yy), (x + r * (0.75 if m != 5 else 0.93), yy)], INK, 3)
    oval(x, y - h, r, depth, "#f5fbff", "#739ec6", 4)
    oval(x, y - h, r - 8, depth * 0.84, "#d8eafa", WHITE, 3)


def ratio(j, t):
    mass = j == 2
    if j in [1, 2]:
        vals = [100, 44] if mass else [200, 100]
        if mass:
            box(156, 593, 929, 103, "#405570", 24)
            box(155, 579, 931, 43, "#9faec9", 9)
            box(483, 627, 262, 60, INK, 8)
            text(613, 655, "BY WEIGHT", 35, LIME)
        for idx, (x, n) in enumerate(zip([381, 829], vals)):
            f = smooth((t - 0.22 * idx) / 0.48)
            if mass:
                # Mass is shown on the scale rather than inferred from a liquid level.
                box(x - 172, 342, 344, 238, "#a3b2ca", 25)
                box(x - 172, 330, 344, 232, WHITE, 25, "#9eacc3")
                box(x - 145, 368, 290, 129, INK, 10)
                text(x, 426, f"{round(n*f)} g", 69, LIME)
                oval(x, 528, 16, 16, BLUE if not idx else TEAL)
            else:
                cylinder(x, 627, 150, 334, 0.8 * n / 200 * f, not idx)
            badge(x, 223, ["Part A", "Part B"][idx], TEAL if idx else BLUE, pt=47)
            if not mass:
                text(x, 734, f"{round(n*f)} mL", 60, INK)
    else:
        for idx, (title, a, b, unit) in enumerate(
            [("By volume", 2, 1, "mL"), ("By weight", 100, 44, "g")]
        ):
            y = 223 + 280 * idx
            box(87, y, 1098, 237, WHITE, 22, "#d2e2f0")
            text(
                141,
                y + 60,
                title if j == 0 else ["Use a cylinder", "Use a scale"][idx],
                50,
                INK,
                460,
                True,
                "lm",
            )
            text(
                1125,
                y + 60,
                (
                    (("2 : 1" if idx == 0 else "100 : 44") + "   /   " + unit)
                    if j == 0
                    else ["300 mL", "144 g"][idx]
                ),
                49,
                BLUE,
                480,
                True,
                "rm",
            )
            f = smooth((t - 0.15 * idx) / 0.51)
            n = 970 * a / (a + b)
            box(141, y + 116, 977, 82, FOG, 10)
            box(141, y + 116, n * f, 82, BLUE, 10)
            box(148 + n, y + 116, (970 - n) * f, 82, TEAL, 10)
            text(141 + n / 2, y + 152, "A", 48, INK if f < 0.58 else WHITE)
            text(148 + n + (970 - n) / 2, y + 152, "B", 48, INK if f < 0.58 else WHITE)
    notes(
        ["TOTALBOAT FATHOM", "VOLUME  /  mL", "WEIGHT  /  g", "CHECK THE LABEL"][j],
        [
            [("Resin", "Part A"), ("Hardener", "Part B"), ("Read the basis", "Volume or mass")],
            [
                ("Total ÷ 3 parts", "300 ÷ 3 = 100"),
                ("A · 2 parts", "200 mL"),
                ("B · 1 part", "100 mL"),
            ],
            [
                ("100 + 44 parts", "144 g total"),
                ("A on the scale", "100 g"),
                ("B on the scale", "44 g"),
            ],
            [
                ("Volume example", "300 mL"),
                ("Weight example", "144 g"),
                ("Two examples", "Use one basis"),
            ],
        ][j],
    )


def scene(k, j, t, poster):
    if k == "garage":
        garage(j, t)
    elif k == "ratio":
        ratio(j, t)
    elif k == "deep":
        depth(j, t)
    elif k == "counter":
        kitchen(j, t)
    elif k == "flake":
        flake(j, t)
    else:
        remaining(k, j, t)


def kitchen(j, t):
    # Floor plan in inches, drawn at eight pixels per inch.
    f = smooth(t / 0.60)
    x, y, s = 245, 245, 8

    def plate(x, y, w, h, c, d):
        box(x + 9, y + 17, w, h, "#cad9ea", 2)
        box(x, y, w, h + 9, d, 2)
        box(x, y, w, h, c, 2)

    def measure(start, end, label):
        a, b = start
        c, d = end
        line([(a, b), (c, d)], INK, 3)
        for u, v in [start, end]:
            if a == c:
                line([(u - 10, v), (u + 10, v)], INK, 3)
            else:
                line([(u, v - 10), (u, v + 10)], INK, 3)
        badge((a + c) / 2, (b + d) / 2, label, INK, pt=38)

    box(x, y, 96 * s, 24 * s, FOG, 3)
    box(x, y + 24 * s, 24 * s, 36 * s, FOG, 3)
    if j == 0:
        plate(x, y, 96 * s * f, 24 * s, BLUE, "#1240af")
    else:
        plate(x, y, 96 * s, 24 * s, BLUE, "#1240af")
        plate(x, y + 24 * s, 24 * s, 36 * s * (f if j == 1 else 1), TEAL, "#045c57")
    measure((x, 195), (x + 96 * s, 195), "96 in")
    measure((x + 96 * s + 80, y), (x + 96 * s + 80, y + 24 * s), "24 in")
    if j == 0:
        badge(620, 339, "16 ft²", INK, pt=55)
    if j >= 1:
        line([(x, y + 24 * s), (x + 24 * s, y + 24 * s)], WHITE, 5)
        measure((x - 76, y + 24 * s), (x - 76, y + 60 * s), "36 in")
        if f > 0.65 or j > 1:
            text(340, 562, "+6 ft²", 46, WHITE)
            text(486, 513, "Return starts here", 43, INK, 540, True, "lm")
            line([(450, 510), (422, 475), (422, 438)], INK, 4)
            oval(422, 438, 7, 7, INK)
    if j >= 2:
        h = 24 * s * (f if j == 2 else 1)
        box(x + 48 * s, y, 24 * s, h + 9, WHITE, 1, INK, 3)
        if h > 100:
            text(x + 60 * s, y + 12 * s, "−4 ft²", 49, INK)
    if j == 3:
        # Front edges 24 + 24 + 24, outer return 48 = 120 inches.
        for a, b in [(0, 24), (24, 48), (72, 96)]:
            yy = y + (60 if a == 0 else 24) * s
            box(x + a * s, yy, 24 * s * f, 14, AMBER, 0)
        box(x - 14, y, 14, 48 * s * f, AMBER, 0)
        badge(838, 651, "120 in × 1.5 in", INK, pt=45)
    notes(
        ["TOP VIEW", "NO OVERLAP", "OPENING", "COATED EDGES"][j],
        [
            [("Main run", "96 × 24 in"), ("Area", "2,304 in²"), ("Divide by 144", "16 ft²")],
            [
                ("Return only", "36 × 24 in"),
                ("Extra area", "6 ft²"),
                ("Both runs", "16 + 6 = 22 ft²"),
            ],
            [
                ("Full-depth cutout", "24 × 24 in"),
                ("Area removed", "4 ft²"),
                ("Net top", "22 − 4 = 18 ft²"),
            ],
            [
                ("Vertical faces", "180 in²"),
                ("Additional area", "1.25 ft²"),
                ("Coated total", "19.25 ft²"),
            ],
        ][j],
    )


def depth(j, t):
    f = smooth(t / 0.75)
    x, y = 197, 735
    w, h = 706, 124

    def point(a, b, z):
        return (x + w * a + b * 214, y - z * h - b * 129)

    def level(z1, z2):
        # Equal-height layers in one constant cross section.
        colour = ["#1446cc", "#008a9a", "#1372b8"][z1]
        side = ["#123696", "#036071", "#0a4b8a"][z1]
        top = ["#88baff", "#70eedb", "#88dafa"][z1]
        poly([point(1, 0, z1), point(1, 1, z1), point(1, 1, z2), point(1, 0, z2)], side, WHITE, 3)
        poly([point(0, 0, z1), point(1, 0, z1), point(1, 0, z2), point(0, 0, z2)], colour, WHITE, 3)
        poly([point(0, 0, z2), point(1, 0, z2), point(1, 1, z2), point(0, 1, z2)], top, WHITE, 3)
        if j >= 2:
            line([point(0.5, 0, z1), point(0.5, 0, z2)], WHITE, 3)
            line([point(0.5, 0, z2), point(0.5, 1, z2)], WHITE, 3)

    poly([point(0, 0, 0), point(1, 0, 0), point(1, 1, 0), point(0, 1, 0)], "#cddbe9", INK, 3)
    for i in range(4):
        line(
            [point(0, 0, i), point(0, 1, i), point(1, 1, i), point(1, 0, i), point(0, 0, i)],
            "#99b0ca",
            3,
        )
    for a in [0, 1]:
        for b in [0, 1]:
            line([point(a, b, 0), point(a, b, 3)], INK, 3)
    for i in range(3):
        frac = 1 if j >= 2 else min(1, max(0, f * 3 - i)) if j == 1 else 0
        if frac > 0:
            level(i, i + frac)
        if j >= 2:
            for n in [0, 1]:
                ready = f * 6 >= 2 * i + n
                label = f"Mix {2*i+n+1}" if j == 3 else "3 L"
                text(*point(0.25 + 0.5 * n, 0, i + 0.5), label, 53, WHITE if ready else "#85aefa")
        elif j == 1 and frac > 0.6:
            text(*point(0.5, 0, i + 0.5), "6 L", 52, WHITE)
    for i in range(4):
        line([(x - 74, y - i * h), (x - 19, y - i * h)], INK, 4)
    for i in range(3):
        text(x - 85, y - (i + 0.5) * h, "1 in", 42, BLUE if i < 3 * f else INK)
    if j == 0:
        badge(632, 472, "18 L  /  3 in", INK, pt=58)
        line([(x - 28, y), (x - 28, y - 3 * h * f)], BLUE, 8)
    else:
        badge(763, 219, "Constant section", INK, pt=38)
    notes(
        ["EXAMPLE ONLY", "VERTICAL LIMIT", "BATCH LIMIT", "PER LIFT"][j],
        [
            [("Total volume", "18 L"), ("Maximum lift", "1 in"), ("Maximum mix", "4 L")],
            [
                ("Depth ÷ limit", "3 in ÷ 1 in"),
                ("Required lifts", "3"),
                ("Per lift", "18 ÷ 3 = 6 L"),
            ],
            [("One lift", "6 L"), ("4 L cap", "2 mixes per lift"), ("Each mix", "6 ÷ 2 = 3 L")],
            [("3 lifts × 2 mixes", "6 batches"), ("Each batch", "3 L"), ("Total", "6 × 3 = 18 L")],
        ][j],
    )


@lru_cache(None)
def chips():
    rng = np.random.default_rng(6601)
    layout = []
    for i in range(2700):
        x, y = rng.uniform(140, 840), rng.uniform(226, 724)
        a = rng.uniform(0, math.tau)
        r = rng.uniform(5, 12)
        points = [(x + r * math.cos(a + u), y + r * math.sin(a + u)) for u in [0, 0.94, 2.8, 4.6]]
        layout.append((points, [INK, "#b9c5d0", BLUE][i % 10 // 6 + (i % 10 == 9)]))
    return layout


@lru_cache(None)
def chip_sample(first, second):
    # Pre-render groups of chips to keep CPU use modest on laptops.
    piece = Image.new("RGB", (740, 540), "#8796a4")
    dd = ImageDraw.Draw(piece)
    for i, (pts, colour) in enumerate(chips()):
        if (i % 10 < 6 and i / 2700 < first / 24) or (i % 10 >= 6 and i / 2700 < second / 24):
            dd.polygon([(x - 120, y - 206) for x, y in pts], colour)
    return piece


def flake(j, t):
    f = smooth(t / 0.68)
    box(105, 190, 770, 574, "#324866", 18)
    im.paste(
        chip_sample(
            round(24 * f) if j == 1 else 24, round(24 * f) if j == 2 else 24 if j != 1 else 0
        ),
        (120, 206),
    )
    for i, (name, amount, col) in enumerate(
        [("Slate", 24, INK), ("Silver", 12, "#778da6"), ("Blue", 4, BLUE)]
    ):
        x, y = 1041, 250 + i * 191
        oval(x, y, 72, 51, col, WHITE, 5)
        text(x, y, "60%" if i == 0 else "30%" if i == 1 else "10%", 40, WHITE)
        text(
            x,
            y + 89,
            name if j == 0 else (f"{amount} lb" if j != 3 else ("5 bags", "3 bags", "1 bag")[i]),
            42,
            INK,
            245,
        )
        if j == 3:
            box(x - 91, y + 125, 182, 11, FOG, 4)
            box(x - 91, y + 125, 182 * smooth((t - i * 0.18) / 0.36), 11, col, 4)
    if j == 0:
        line([(120, 206), (120 + 737 * f, 206)], LIME, 7)
        badge(492, 475, "40 lb blend", INK, pt=58)
    notes(
        ["SIMULATED SAMPLE", "SLATE WEIGHT", "ACCENT WEIGHTS", "5 LB BAGS"][j],
        [
            [("Main color", "60% slate"), ("Accents", "30% + 10%"), ("Total", "100%")],
            [("Multiply", "40 lb × 0.60"), ("Main color", "24 lb"), ("For accents", "16 lb")],
            [("Silver · 30%", "12 lb"), ("Blue · 10%", "4 lb"), ("24 + 12 + 4", "40 lb")],
            [
                ("5 + 3 + 1 bags", "45 lb bought"),
                ("Mix by weight", "40 lb blend"),
                ("Unmixed spare", "5 lb"),
            ],
        ][j],
    )


def mold(j, t):
    # Orthographic silicone tray with six equal-depth wells.
    f = smooth(t / 0.74)
    box(80, 200, 1090, 438, "#adc3db", 74)
    box(80, 187, 1090, 430, "#d2e6f8", 74, "#86a6c4", 4)
    for i in range(6):
        x, y = 290 + i % 3 * 333, 300 + i // 3 * 204
        frac = (
            f
            if i == 0 and j == 0
            else 0 if j == 0 else min(1, max(0, f * 5 - i + 1)) if j == 1 else 1.0
        )
        oval(x, y, 143, 86, "#7e9dc1", WHITE, 4)
        oval(x, y + 20, 130, 61, "#a2c2e4")
        if frac > 0:
            yfill = y + 20 - frac * 20
            oval(x, yfill, 131 + 7 * frac, 61 + 19 * frac, "#106ad0", "#07489a", 3)
            dr.arc((x - 119, yfill - 56, x + 119, yfill + 56), 200, 306, "#c3f5ff", 6)
            text(x, yfill + 2, "35 mL" if frac == 1 else f"{round(frac*35)}", 45, WHITE)
    if j == 0:
        badge(620, 715, "35 mL per cavity", INK, pt=48)
    elif j == 1:
        badge(620, 715, f"{round(35+175*f)} mL", INK, pt=48)
    else:
        box(110, 685, 1030, 70, FOG, 9)
        box(110, 685, 1030 * 210 / 250, 70, BLUE, 9)
        box(110 + 1030 * 210 / 250, 685, 1030 * 21 / 250 * (f if j == 2 else 1), 70, TEAL, 9)
        if j == 3:
            box(110 + 1030 * 231 / 250, 685, 1030 * 19 / 250 * f, 70, AMBER, 9)
        text(558, 717, ("210 + 21 mL" if j == 2 else "231 mL  /  250 mL"), 47, WHITE)
    notes(
        ["ONE WELL", "FULL TRAY", "ALLOWANCE", "STOCK CHECK"][j],
        [
            [("Capacity", "35 mL"), ("Matching cavities", "6"), ("Assumption", "Equal size")],
            [("One cavity", "35 mL"), ("Multiply by six", "6 × 35 mL"), ("Tray total", "210 mL")],
            [("Reserve", "210 × 10%"), ("Extra", "21 mL"), ("Plan for", "231 mL")],
            [("Supply", "250 mL"), ("Planned", "231 mL"), ("Spare", "19 mL")],
        ][j],
    )


def remaining(k, j, t):
    if k == "mold":
        mold(j, t)
        return
    es = k == "cobertura"
    f = smooth(t / 0.64)

    def local(s):
        return s.replace(".", ",") if es else s

    if j == 0:
        a, b, c, d = (268, 401), (679, 401), (950, 225), (539, 225)
        poly([a, b, c, d], "#b2ddff", INK, 4)
        poly([a, b, (679, 737), (268, 737)], "#ccdef2", INK, 4)
        poly([b, c, (950, 561), (679, 737)], "#aacbec", INK, 4)
        h = 336 * f
        poly([(268, 737 - h), (679, 737 - h), (679, 737), (268, 737)], BLUE, INK, 3)
        poly([(679, 737 - h), (950, 561 - h), (950, 561), (679, 737)], "#0c429d", INK, 3)
        poly([(268, 737 - h), (679, 737 - h), (950, 561 - h), (539, 561 - h)], "#74dbf2", INK, 3)
        for i in range(1, 10):
            line([(268, 737 - i * 33.6), (307, 737 - i * 33.6)], INK, 3)
        badge(473, 562, "1 L", INK, pt=70)
        text(474, 769, "10 cm", 41)
        text(174, 564, "10 cm", 41)
        text(845, 697, "10 cm", 41)
    else:
        # Same volume in a bed of varying spread. Vertical scale enlarged for legibility.
        area = 2 if j == 1 else (2 - f if j == 2 else 1 - 0.5 * f)
        depth = 1 / area

        def p(x, y, h):
            return (138 + 420 * x + 190 * y, 693 - 294 * y - 68 * h)

        for n in range(4):
            poly(
                [p(n / 2, 0, 0), p(n / 2 + 0.5, 0, 0), p(n / 2 + 0.5, 1, 0), p(n / 2, 1, 0)],
                "#d5e1ef",
                WHITE,
                4,
            )
        if j == 1:
            area *= f
        poly([p(0, 0, 0), p(area, 0, 0), p(area, 0, depth), p(0, 0, depth)], "#043b9e", INK, 3)
        poly(
            [p(area, 0, 0), p(area, 1, 0), p(area, 1, depth), p(area, 0, depth)], "#0757bc", INK, 3
        )
        poly([p(0, 0, depth), p(area, 0, depth), p(area, 1, depth), p(0, 1, depth)], BLUE, INK, 3)
        for n in range(1, 4):
            if n / 2 < area:
                line([p(n / 2, 0, depth), p(n / 2, 1, depth)], "#a6daff", 3)
        badge(630, 219, "1 L  /  " + local(f"{depth:.2f}") + " mm", pt=46)
        if area >= 0.48 and (j != 1 or f == 1):
            badge(*p(area / 2, 0.5, depth), local(f"{area:.2f}") + " m²", WHITE, INK, pt=46)
        text(
            640,
            757,
            "Espesor ampliado para la ilustración" if es else "Thickness enlarged for clarity",
            39,
            INK,
            1100,
        )
    if es:
        rows = (
            [("Lado", "10 cm"), ("Volumen", "10 × 10 × 10"), ("Total", "1.000 cm³")]
            if j == 0
            else [
                ("Mezcla", "1 L"),
                ("Espesor húmedo", ["", "0,5 mm", "1 mm", "2 mm"][j]),
                ("Área teórica", ["", "2 m²", "1 m²", "0,5 m²"][j]),
            ]
        )
        notes("SIN PÉRDIDAS", rows)
    else:
        rows = (
            [("Side length", "10 cm"), ("Volume", "10 × 10 × 10"), ("Total", "1,000 cm³")]
            if j == 0
            else [
                ("Mixed resin", "1 L"),
                ("Wet thickness", ["", "0.5 mm", "1 mm", "2 mm"][j]),
                ("Theoretical area", ["", "2 m²", "1 m²", "0.5 m²"][j]),
            ]
        )
        notes("BEFORE LOSSES", rows)


def frame(k, f, poster=False):
    j, n = divmod(f, SECONDS * FPS)
    t = n / (SECONDS * FPS - 1)
    head, sub = LESSONS[k][j + 1].split("|")
    chrome(k, j, LESSONS[k][0] if poster else head, sub, poster)
    if k == "river":
        river(j, t, poster)
    else:
        scene(k, j, t, poster)
    if not poster:
        box(j * 481, 1066, 476 * t, 14, AQUA, 0)
    return im


def render(k):
    print(k, "started", flush=True)
    start = time.time()
    path = TEMP / (k + ".mp4")
    pipe = subprocess.Popen(
        [
            imageio_ffmpeg.get_ffmpeg_exe(),
            "-loglevel",
            "error",
            "-y",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            f"{W}x{H}",
            "-r",
            str(FPS),
            "-i",
            "-",
            "-an",
            "-c:v",
            "libx264",
            "-threads",
            "3",
            "-crf",
            "19",
            "-preset",
            "veryfast",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            str(path),
        ],
        stdin=subprocess.PIPE,
    )
    poster = frame(k, 436, True)
    poster.save(TEMP / (k + ".webp"), quality=90)
    for f in range(FPS * SECONDS * 4):
        pipe.stdin.write(frame(k, f).tobytes())
    pipe.stdin.close()
    if pipe.wait():
        raise RuntimeError(k)
    os.replace(path, OUT / (k + ".mp4"))
    os.replace(TEMP / (k + ".webp"), OUT / (k + ".webp"))
    print(k, "finished in", round(time.time() - start), "sec.", flush=True)


if __name__ == "__main__":
    for k in sys.argv[1:] or LESSONS:
        if k.startswith("qa-"):
            k = k[3:]
            sheet = Image.new("RGB", (1280, 720))
            for i in range(4):
                sheet.paste(
                    frame(k, i * 240 + 190).resize((640, 360), Image.Resampling.LANCZOS),
                    (i % 2 * 640, i // 2 * 360),
                )
            sheet.save(TEMP / (k + "test.png"))
        else:
            render(k)
