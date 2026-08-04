#!/usr/bin/env python3
"""Generate OG image and other PNG assets for Lunji Trading website."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
import random
import math

OUT_DIR = r"d:\文件\文件\ly\网站\lunjitrading\images"

# Cyber palette
BG = (5, 8, 22)
BG2 = (10, 14, 39)
CYAN = (0, 240, 255)
MAGENTA = (255, 0, 212)
GREEN = (0, 255, 136)
PURPLE = (139, 92, 246)
YELLOW = (255, 215, 0)
WHITE = (255, 255, 255)
GREY = (163, 184, 216)


def hex_color(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))


def draw_grid(img, step=40, color=(0, 240, 255), alpha=18):
    w, h = img.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=(*color, alpha), width=1)
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=(*color, alpha), width=1)
    img.paste(overlay, (0, 0), overlay)


def draw_nebula(img):
    w, h = img.size
    base = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(base)
    # Cyan blob
    for r, alpha in [(400, 18), (250, 30), (120, 50)]:
        d.ellipse([-50, -50, w//2 + 200, h//2 + 200], fill=(*CYAN, alpha))
    # Magenta blob
    for r, alpha in [(400, 14), (250, 25)]:
        d.ellipse([w//2 - 100, h//2 - 100, w + 100, h + 100], fill=(*MAGENTA, alpha))
    # Purple
    d.ellipse([w//3, h//3, 2*w//3, 2*h//3], fill=(*PURPLE, 12))
    base = base.filter(ImageFilter.GaussianBlur(60))
    img.paste(base, (0, 0), base)


def draw_hex_logo(draw, cx, cy, size=80):
    """Draw a simple hexagonal L logo."""
    points = []
    for i in range(6):
        angle = math.radians(60 * i - 30)
        x = cx + size * math.cos(angle)
        y = cy + size * math.sin(angle)
        points.append((x, y))
    draw.polygon(points, outline=CYAN, width=3)
    inner = []
    for i in range(6):
        angle = math.radians(60 * i - 30)
        x = cx + (size - 12) * math.cos(angle)
        y = cy + (size - 12) * math.sin(angle)
        inner.append((x, y))
    draw.polygon(inner, outline=GREEN, width=2)
    # L letter
    draw.line([(cx - 14, cy - 16), (cx - 14, cy + 16), (cx + 14, cy + 16)],
              fill=CYAN, width=5)
    draw.ellipse([cx + 10, cy + 12, cx + 20, cy + 22], fill=GREEN)


def try_font(size, bold=False):
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\verdana.ttf",
    ]
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                pass
    return ImageFont.load_default()


def text_size(draw, text, font):
    try:
        bbox = draw.textbbox((0, 0), text, font=font)
        return bbox[2] - bbox[0], bbox[3] - bbox[1]
    except Exception:
        return len(text) * 10, 20


def generate_og():
    """Generate 1200x630 OG cover image."""
    img = Image.new("RGB", (1200, 630), BG)
    draw = ImageDraw.Draw(img)
    draw_nebula(img)
    draw_grid(img, step=60, alpha=12)
    # Floating shapes
    draw.rectangle([950, 80, 1050, 180], outline=MAGENTA, width=2)
    draw.ellipse([60, 480, 140, 560], outline=CYAN, width=2)
    # Logo
    draw_hex_logo(draw, 200, 200, size=70)
    # Brand name
    title_font = try_font(72, bold=True)
    sub_font = try_font(28)
    tag_font = try_font(22)
    body_font = try_font(26)
    small_font = try_font(18)
    draw.text((310, 170), "LUNJI TRADING", fill=WHITE, font=title_font)
    draw.text((310, 240), "/ R & D   S T U D I O /", fill=CYAN, font=tag_font)
    draw.text((310, 290), "Minimalist. Privacy-First. Programmatic.", fill=GREEN, font=body_font)
    draw.text((80, 470), "Crafting immersive digital products with",
              fill=GREY, font=body_font)
    draw.text((80, 505), "elegant minimalism, deterministic privacy,",
              fill=GREY, font=body_font)
    draw.text((80, 540), "and human-centric interaction.",
              fill=GREY, font=body_font)
    # Bottom URL
    draw.text((80, 590), "lunjitrading.com", fill=CYAN, font=sub_font)
    # Right side stats-ish
    draw.text((900, 580), "12+ apps shipped · 0 cloud trackers",
              fill=GREY, font=small_font)
    img.save(os.path.join(OUT_DIR, "og-cover.png"), "PNG", optimize=True)
    print("OG cover generated")


def generate_hero():
    """Generate 1600x900 hero background."""
    img = Image.new("RGB", (1600, 900), BG)
    draw = ImageDraw.Draw(img)
    draw_nebula(img)
    draw_grid(img, step=80, alpha=15)
    # Floating hex outline
    for i in range(8):
        cx = random.randint(100, 1500)
        cy = random.randint(100, 800)
        size = random.randint(30, 80)
        draw.polygon([(cx + size*math.cos(math.radians(60*k-30)),
                       cy + size*math.sin(math.radians(60*k-30))) for k in range(6)],
                     outline=random.choice([CYAN, MAGENTA, GREEN]),
                     width=1)
    img = img.filter(ImageFilter.GaussianBlur(1))
    img.save(os.path.join(OUT_DIR, "hero-bg.png"), "PNG", optimize=True)
    print("Hero background generated")


def generate_feature_card(filename, color_hex):
    """Generate feature card visual."""
    color = hex_color(color_hex)
    img = Image.new("RGB", (800, 600), BG2)
    draw = ImageDraw.Draw(img)
    draw_nebula(img)
    # Center hexagon with gradient feel
    cx, cy = 400, 300
    for r in range(200, 240, 4):
        points = [(cx + r*math.cos(math.radians(60*k-30)),
                   cy + r*math.sin(math.radians(60*k-30))) for k in range(6)]
        alpha = max(20, 80 - (r - 200) * 2)
        overlay = Image.new("RGBA", (800, 600), (0, 0, 0, 0))
        od = ImageDraw.Draw(overlay)
        od.polygon(points, outline=(*color, alpha))
        img.paste(overlay, (0, 0), overlay)
    # Inner solid
    draw.polygon([(cx + 80*math.cos(math.radians(60*k-30)),
                   cy + 80*math.sin(math.radians(60*k-30))) for k in range(6)],
                 outline=color, width=4)
    # Core
    draw.ellipse([cx - 30, cy - 30, cx + 30, cy + 30], fill=color)
    draw.ellipse([cx - 12, cy - 12, cx + 12, cy + 12], fill=WHITE)
    img.save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)
    print(f"{filename} generated")


def generate_studio_photo():
    """Generate studio placeholder visual."""
    img = Image.new("RGB", (1200, 800), BG)
    draw = ImageDraw.Draw(img)
    draw_nebula(img)
    draw_grid(img, step=40, alpha=10)
    # Center logo large
    draw_hex_logo(draw, 600, 400, size=160)
    # Corner accents
    draw.line([(40, 40), (40, 120), (120, 120)], fill=CYAN, width=3)
    draw.line([(1160, 40), (1160, 120), (1080, 120)], fill=CYAN, width=3)
    draw.line([(40, 760), (40, 680), (120, 680)], fill=MAGENTA, width=3)
    draw.line([(1160, 760), (1160, 680), (1080, 680)], fill=MAGENTA, width=3)
    img.save(os.path.join(OUT_DIR, "studio.png"), "PNG", optimize=True)
    print("studio.png generated")


if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    random.seed(42)
    generate_og()
    generate_hero()
    generate_studio_photo()
    generate_feature_card("feature-privacy.png", "#00ff88")
    generate_feature_card("feature-gen.png", "#00f0ff")
    generate_feature_card("feature-design.png", "#ff00d4")
    generate_feature_card("feature-eng.png", "#8b5cf6")
    print("All images generated successfully.")