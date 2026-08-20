"""
Generate tasteful abstract placeholder images in the Elegant Retreat palette.

These are stand-ins only. Replace every file under public/images/ with real
photography of the property (same file names) - see public/images/README.md.

Usage:  python scripts/generate-placeholders.py
Requires: Pillow  (pip install pillow)
"""
from __future__ import annotations

import math
import os
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent / "public" / "images"

# Palette (kept in sync with src/app/globals.css)
CREAM = (246, 241, 231)
SAND = (232, 223, 208)
STONE = (196, 187, 172)
SAGE = (151, 168, 143)
MOSS = (96, 124, 98)
FOREST = (47, 84, 62)
DEEP = (27, 52, 38)
GOLD = (201, 169, 97)

PALETTES = {
    "dawn": dict(sky=(CREAM, SAND), sun=GOLD, hills=[SAGE, MOSS, FOREST, DEEP]),
    "day": dict(sky=((236, 240, 230), SAND), sun=(224, 206, 160), hills=[SAGE, MOSS, FOREST, DEEP]),
    "dusk": dict(sky=((214, 206, 190), (164, 156, 140)), sun=GOLD, hills=[MOSS, FOREST, DEEP, (18, 36, 26)]),
    "night": dict(sky=((52, 72, 60), (20, 38, 28)), sun=(220, 205, 170), hills=[FOREST, DEEP, (18, 36, 26), (12, 24, 18)]),
    "interior": dict(sky=(CREAM, (226, 214, 196)), sun=None, hills=[STONE, (170, 158, 140), (124, 112, 96), (92, 82, 70)]),
    "water": dict(sky=((228, 236, 232), (176, 200, 190)), sun=(232, 220, 190), hills=[SAGE, (120, 150, 140), (70, 110, 100), (40, 80, 70)]),
}


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def gradient(w, h, top, bottom):
    img = Image.new("RGB", (w, h), top)
    px = img.load()
    for y in range(h):
        c = lerp(top, bottom, y / max(1, h - 1))
        for x in range(w):
            px[x, y] = c
    return img


def hill_polygon(w, h, base_y, amp, freq, phase, rng):
    pts = []
    steps = 120
    for i in range(steps + 1):
        x = w * i / steps
        y = base_y + amp * math.sin(freq * (x / w) * math.tau + phase) + amp * 0.4 * math.sin(2.7 * freq * (x / w) * math.tau + phase * 1.7)
        pts.append((x, y))
    pts += [(w, h), (0, h)]
    return pts


def render(path: Path, w: int, h: int, palette: str, seed: int):
    rng = random.Random(seed)
    p = PALETTES[palette]
    img = gradient(w, h, *p["sky"])
    draw = ImageDraw.Draw(img, "RGBA")

    if p["sun"]:
        r = int(min(w, h) * rng.uniform(0.08, 0.14))
        cx = int(w * rng.uniform(0.3, 0.7))
        cy = int(h * rng.uniform(0.22, 0.4))
        glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        gd = ImageDraw.Draw(glow)
        gd.ellipse([cx - r * 2, cy - r * 2, cx + r * 2, cy + r * 2], fill=p["sun"] + (60,))
        glow = glow.filter(ImageFilter.GaussianBlur(r * 0.9))
        img.paste(glow, (0, 0), glow)
        draw = ImageDraw.Draw(img, "RGBA")
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=p["sun"] + (235,))

    layers = p["hills"]
    n = len(layers)
    for i, col in enumerate(layers):
        base = h * (0.48 + 0.13 * i)
        amp = h * rng.uniform(0.03, 0.07)
        freq = rng.uniform(0.6, 1.4)
        phase = rng.uniform(0, math.tau)
        alpha = 200 + int(55 * i / max(1, n - 1))
        layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ld = ImageDraw.Draw(layer)
        ld.polygon(hill_polygon(w, h, base, amp, freq, phase, rng), fill=col + (alpha,))
        layer = layer.filter(ImageFilter.GaussianBlur(1.2))
        img.paste(layer, (0, 0), layer)

    # soft vignette
    vign = Image.new("L", (w, h), 0)
    vd = ImageDraw.Draw(vign)
    vd.ellipse([-w * 0.25, -h * 0.25, w * 1.25, h * 1.25], fill=255)
    vign = vign.filter(ImageFilter.GaussianBlur(min(w, h) * 0.25))
    dark = Image.new("RGB", (w, h), (10, 20, 14))
    img = Image.composite(img, Image.blend(img, dark, 0.35), vign)

    # fine grain
    noise = Image.effect_noise((w, h), 18).convert("L")
    grain = Image.merge("RGB", (noise, noise, noise))
    img = Image.blend(img, grain, 0.045)

    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "JPEG", quality=82, optimize=True, progressive=True)
    return path


def og_image(path: Path):
    w, h = 1200, 630
    render(path, w, h, "dusk", 77)
    img = Image.open(path).convert("RGB")
    draw = ImageDraw.Draw(img, "RGBA")
    draw.rectangle([0, 0, w, h], fill=(18, 36, 26, 90))
    font_path = None
    for cand in ["C:/Windows/Fonts/georgiai.ttf", "C:/Windows/Fonts/georgia.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"]:
        if os.path.exists(cand):
            font_path = cand
            break
    try:
        big = ImageFont.truetype(font_path, 88) if font_path else ImageFont.load_default()
        small = ImageFont.truetype(font_path, 28) if font_path else ImageFont.load_default()
    except Exception:
        big = small = ImageFont.load_default()
    title = "Elegant Retreat"
    sub = "Your Perfect Escape Into Nature"
    tb = draw.textbbox((0, 0), title, font=big)
    sb = draw.textbbox((0, 0), sub, font=small)
    draw.text(((w - (tb[2] - tb[0])) / 2, h / 2 - 80), title, font=big, fill=CREAM)
    draw.line([(w / 2 - 40, h / 2 + 36), (w / 2 + 40, h / 2 + 36)], fill=GOLD, width=2)
    draw.text(((w - (sb[2] - sb[0])) / 2, h / 2 + 60), sub, font=small, fill=SAND)
    img.save(path, "JPEG", quality=86, optimize=True)


SPEC = [
    ("hero/hero-main.jpg", 1920, 1200, "dawn", 1),
    ("about/about-main.jpg", 1200, 1500, "day", 2),
    ("about/about-detail.jpg", 900, 1100, "interior", 3),
    ("rooms/deluxe-room.jpg", 1200, 900, "interior", 4),
    ("rooms/premium-room.jpg", 1200, 900, "day", 5),
    ("rooms/family-cottage.jpg", 1200, 900, "dusk", 6),
    ("experiences/swimming.jpg", 1200, 900, "water", 7),
    ("experiences/nature-walks.jpg", 1200, 900, "day", 8),
    ("experiences/outdoor-activities.jpg", 1200, 900, "dawn", 9),
    ("experiences/indoor-games.jpg", 1200, 900, "interior", 10),
    ("experiences/family-time.jpg", 1200, 900, "dusk", 11),
    ("experiences/campfire.jpg", 1200, 900, "night", 12),
    ("gallery/gallery-01.jpg", 1200, 1500, "dawn", 13),
    ("gallery/gallery-02.jpg", 1200, 900, "water", 14),
    ("gallery/gallery-03.jpg", 1200, 900, "interior", 15),
    ("gallery/gallery-04.jpg", 1200, 1500, "day", 16),
    ("gallery/gallery-05.jpg", 1600, 900, "dusk", 17),
    ("gallery/gallery-06.jpg", 1200, 1500, "night", 18),
    ("gallery/gallery-07.jpg", 1200, 1500, "interior", 19),
    ("gallery/gallery-08.jpg", 1200, 900, "dawn", 20),
    ("gallery/gallery-09.jpg", 1200, 900, "day", 21),
    ("gallery/gallery-10.jpg", 1600, 900, "water", 22),
    ("dining/dining-main.jpg", 1200, 1000, "interior", 23),
    ("events/events-main.jpg", 1200, 900, "dusk", 24),
    ("cta/final-cta.jpg", 1920, 1080, "night", 25),
]

if __name__ == "__main__":
    for rel, w, h, pal, seed in SPEC:
        out = render(ROOT / rel, w, h, pal, seed)
        print("wrote", out.relative_to(ROOT.parent.parent), f"{out.stat().st_size // 1024} KB")
    og_image(ROOT / "og" / "og-image.jpg")
    print("wrote og/og-image.jpg")
