#!/usr/bin/env python3
"""Build annotated figures and original practice illustrations for the manual."""
from PIL import Image, ImageDraw, ImageFont
from math import atan2, cos, sin, pi
from pathlib import Path

SRC = Path("/media/Datos/bebras/manual_estudiantes/src")
OUT = Path("/media/Datos/bebras/manual_estudiantes/assets")
OUT.mkdir(parents=True, exist_ok=True)

FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

ORANGE = (232, 73, 29)
WHITE = (255, 255, 255)
BLUE = (30, 90, 168)
INK = (34, 34, 34)


def badge(draw, x, y, n, r=30):
    draw.ellipse([x - r - 6, y - r - 6, x + r + 6, y + r + 6], fill=WHITE)
    draw.ellipse([x - r, y - r, x + r, y + r], fill=ORANGE)
    font = ImageFont.truetype(FONT_BOLD, int(r * 1.25))
    label = str(n)
    bbox = draw.textbbox((0, 0), label, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((x - tw / 2 - bbox[0], y - th / 2 - bbox[1]), label, font=font, fill=WHITE)


def arrow(draw, x1, y1, x2, y2, width=5, color=ORANGE, head=15):
    draw.line((x1, y1, x2, y2), fill=color, width=width)
    ang = atan2(y2 - y1, x2 - x1)
    p1 = (x2 - head * cos(ang - 0.5), y2 - head * sin(ang - 0.5))
    p2 = (x2 - head * cos(ang + 0.5), y2 - head * sin(ang + 0.5))
    draw.polygon([(x2, y2), p1, p2], fill=color)


def annotate(name, marks, out_name=None, scale=1.0):
    """marks: list of (number, badge_x, badge_y, target_x, target_y, radius)."""
    img = Image.open(SRC / name).convert("RGB")
    if scale != 1.0:
        img = img.resize((int(img.width * scale), int(img.height * scale)), Image.LANCZOS)
    draw = ImageDraw.Draw(img)
    for n, bx, by, tx, ty, r in marks:
        bx, by, tx, ty, r = [v * scale for v in (bx, by, tx, ty, r)]
        if (tx, ty) != (bx, by):
            # Stop the line at the badge edge so it does not run under the number.
            dx, dy = tx - bx, ty - by
            dist = max((dx * dx + dy * dy) ** 0.5, 1)
            sx, sy = bx + dx / dist * (r + 7), by + dy / dist * (r + 7)
            ex, ey = tx - dx / dist * 3, ty - dy / dist * 3
            arrow(draw, sx, sy, ex, ey)
        badge(draw, bx, by, n, r)
    img.save(OUT / (out_name or name), optimize=True)


# --- Platform screenshots -------------------------------------------------
annotate("image12.png", [
    (1, 385, 160, 385, 160, 17),
    (2, 385, 232, 385, 232, 17),
    (3, 385, 366, 385, 366, 17),
], "fig-login.png")

annotate("image13.png", [
    (1, 930, 186, 904, 186, 26),
    (2, 930, 300, 966, 300, 26),
], "fig-panel.png")

annotate("image14.png", [
    (1, 135, 190, 175, 190, 20),
], "fig-start.png")

annotate("image15.png", [
    (1, 862, 165, 928, 130, 32),
    (2, 48, 220, 100, 200, 30),
    (3, 700, 1023, 800, 1023, 34),
], "fig-list.png")

annotate("image16.png", [
    (1, 105, 30, 62, 30, 30),
    (2, 1240, 30, 1142, 30, 30),
    (3, 850, 108, 900, 108, 30),
], "fig-task.png")

annotate("image18.png", [
    (1, 1245, 700, 1182, 700, 34),
], "fig-submitted.png")

annotate("image20.png", [
    (1, 852, 107, 908, 107, 34),
    (2, 38, 187, 72, 187, 30),
    (3, 38, 676, 66, 676, 30),
    (4, 1492, 187, 1528, 187, 30),
], "fig-check.png")

annotate("image21.png", [
    (1, 820, 650, 872, 650, 34),
], "fig-finish.png")

# --- Mascot: crop the beaver and remove the flat white background ---------
mascot = Image.open(SRC / "image18.png").convert("RGBA").crop((800, 250, 1160, 600))
for corner in [(0, 0), (mascot.width - 1, 0), (0, mascot.height - 1), (mascot.width - 1, mascot.height - 1)]:
    ImageDraw.floodfill(mascot, corner, (255, 255, 255, 0), thresh=24)
mascot.save(OUT / "mascota.png", optimize=True)

# --- Helpers for original illustrations -----------------------------------
S = 2  # supersampling


def canvas(w, h, bg=(255, 255, 255)):
    return Image.new("RGB", (w * S, h * S), bg)


def finish(img, w, h, name):
    img = img.resize((w, h), Image.LANCZOS)
    img.save(OUT / name, optimize=True)


def bead(draw, x, y, r, color, shape="circle"):
    if shape == "circle":
        draw.ellipse([x - r, y - r, x + r, y + r], fill=color, outline=INK, width=3 * S)
    elif shape == "triangle":
        pts = [(x, y - r * 1.15), (x - r * 1.1, y + r * 0.85), (x + r * 1.1, y + r * 0.85)]
        draw.polygon(pts, fill=color, outline=INK, width=3 * S)
    elif shape == "square":
        draw.rectangle([x - r * 0.9, y - r * 0.9, x + r * 0.9, y + r * 0.9], fill=color, outline=INK, width=3 * S)


# Exercise 1: bead pattern
W, H = 1200, 470
img = canvas(W, H)
d = ImageDraw.Draw(img)
seq = [("circle", BLUE), ("circle", BLUE), ("triangle", (242, 140, 40)),
       ("circle", BLUE), ("circle", BLUE), ("triangle", (242, 140, 40)),
       ("circle", BLUE), ("circle", BLUE)]
for i, (shape, color) in enumerate(seq):
    bead(d, (85 + i * 128) * S, 135 * S, 44 * S, color, shape)
# unknown bead
cx, cy, r = 85 + 8 * 128, 135, 44
d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], outline=(120, 120, 120), width=4 * S)
font_q = ImageFont.truetype(FONT_BOLD, 58 * S)
bbox = d.textbbox((0, 0), "?", font=font_q)
d.text(((cx * S) - (bbox[2] - bbox[0]) / 2 - bbox[0], (cy * S) - (bbox[3] - bbox[1]) / 2 - bbox[1]),
       "?", font=font_q, fill=(120, 120, 120))
# options
opts = [("A", "triangle", (242, 140, 40)), ("B", "circle", BLUE),
        ("C", "circle", (242, 140, 40)), ("D", "triangle", BLUE)]
font_opt = ImageFont.truetype(FONT_BOLD, 34 * S)
for i, (letter, shape, color) in enumerate(opts):
    ox = 210 + i * 260
    d.text((ox * S, 268 * S), letter, font=font_opt, fill=INK)
    bead(d, ox * S, 390 * S, 48 * S, color, shape)
finish(img, W, H, "ej-patron.png")

# Exercise 2: grid route
W = H = 640
img = canvas(W, H)
d = ImageDraw.Draw(img)
n, margin, cell = 5, 70, 100
# grid
for i in range(n + 1):
    x = margin + i * cell
    y = margin + i * cell
    d.line([x * S, margin * S, x * S, (margin + n * cell) * S], fill=(190, 200, 210), width=2 * S)
    d.line([margin * S, y * S, (margin + n * cell) * S, y * S], fill=(190, 200, 210), width=2 * S)
d.rectangle([margin * S, margin * S, (margin + n * cell) * S, (margin + n * cell) * S],
            outline=(120, 135, 150), width=3 * S)
# trees at obstacles
obstacles = {(1, 1), (3, 1), (4, 1), (0, 2), (1, 2), (0, 3), (1, 3), (2, 3),
             (3, 3), (0, 4), (1, 4), (2, 4), (3, 4)}
for (cx, cy) in obstacles:
    x = margin + cx * cell + cell / 2
    y = margin + cy * cell + cell / 2
    d.rectangle([(x - 6) * S, (y + 18) * S, (x + 6) * S, (y + 34) * S], fill=(120, 82, 45))
    d.polygon([(x * S, (y - 34) * S), ((x - 28) * S, (y + 16) * S), ((x + 28) * S, (y + 16) * S)],
              fill=(46, 125, 70), outline=(30, 90, 50), width=2 * S)
# start: blue circle with "TÚ"
sx = margin + 0 * cell + cell / 2
sy = margin + 0 * cell + cell / 2
d.ellipse([(sx - 32) * S, (sy - 32) * S, (sx + 32) * S, (sy + 32) * S], fill=BLUE, outline=INK, width=2 * S)
font_s = ImageFont.truetype(FONT_BOLD, 22 * S)
bbox = d.textbbox((0, 0), "TÚ", font=font_s)
d.text(((sx * S) - (bbox[2] - bbox[0]) / 2 - bbox[0], (sy * S) - (bbox[3] - bbox[1]) / 2 - bbox[1]),
       "TÚ", font=font_s, fill=WHITE)
# goal: acorn
gx = margin + 4 * cell + cell / 2
gy = margin + 4 * cell + cell / 2
d.ellipse([(gx - 22) * S, (gy - 10) * S, (gx + 22) * S, (gy + 34) * S], fill=(196, 140, 82), outline=INK, width=2 * S)
d.rounded_rectangle([(gx - 26) * S, (gy - 26) * S, (gx + 26) * S, (gy - 6) * S], radius=6 * S,
                    fill=(120, 82, 45), outline=INK, width=2 * S)
d.line([(gx) * S, (gy - 34) * S, (gx + 4) * S, (gy - 26) * S], fill=(80, 55, 30), width=4 * S)
finish(img, W, H, "ej-ruta.png")

# Exercise 3: seats
W, H = 1000, 250
img = canvas(W, H, (255, 255, 255))
d = ImageDraw.Draw(img)
font_seat = ImageFont.truetype(FONT_BOLD, 34 * S)
font_num = ImageFont.truetype(FONT_BOLD, 22 * S)
for i in range(4):
    x0, y0 = 70 + i * 230, 55
    d.rounded_rectangle([x0 * S, y0 * S, (x0 + 170) * S, (y0 + 140) * S], radius=14 * S,
                        fill=(234, 243, 252), outline=BLUE, width=3 * S)
    d.text(((x0 + 20) * S, (y0 + 12) * S), f"{i+1}", font=font_num, fill=BLUE)
    bbox = d.textbbox((0, 0), "?", font=font_seat)
    d.text(((x0 + 85) * S - (bbox[2] - bbox[0]) / 2 - bbox[0], (y0 + 78) * S - (bbox[3] - bbox[1]) / 2 - bbox[1]),
           "?", font=font_seat, fill=(140, 150, 160))
finish(img, W, H, "ej-fila.png")

print("assets written:", len(list(OUT.glob('*.png'))))
for p in sorted(OUT.glob('*.png')):
    print(p.name, Image.open(p).size)
