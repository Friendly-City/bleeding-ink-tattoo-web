"""Generate a high-contrast 1200x1800 printable PNG shop counter QR card.

Usage:
    python scripts/generate_review_qr.py \\
        --url "https://search.google.com/local/writereview?placeid=ChIJ..." \\
        --out "output/review-counter-card.png"
"""

from __future__ import annotations

import argparse
import math
import sys
from pathlib import Path
from urllib.parse import urlparse

import qrcode
from PIL import Image, ImageDraw, ImageFont

# Bleeding Ink brand tokens (mirror src/lib/constants.ts)
BLEED_RED = "#8B0000"
BLEED_RED_BRIGHT = "#E63946"
INK_BLACK = "#0A0A0A"
BONE_WHITE = "#F5F1E8"
GOLD = "#C9A84C"
PURE_WHITE = "#FFFFFF"

CARD_WIDTH = 1200
CARD_HEIGHT = 1800


def validate_https_url(raw: str) -> str:
    url = raw.strip()
    if not url or any(ch.isspace() for ch in url):
        raise ValueError("Review URL must be a non-empty HTTPS URL without spaces.")
    parsed = urlparse(url)
    if parsed.scheme != "https" or not parsed.netloc:
        raise ValueError("Review URL must use https:// and include a valid hostname.")
    if parsed.username or parsed.password:
        raise ValueError("Review URL must not contain embedded credentials.")
    return url


def load_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in candidates:
        if Path(path).is_file():
            try:
                return ImageFont.truetype(path, size=size)
            except OSError:
                continue
    return ImageFont.load_default()


DISPLAY_FONTS = [
    "C:/Windows/Fonts/impact.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/System/Library/Fonts/Supplemental/Impact.ttf",
]

BODY_BOLD_FONTS = [
    "C:/Windows/Fonts/arialbd.ttf",
    "C:/Windows/Fonts/segoeuib.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
]

BODY_FONTS = [
    "C:/Windows/Fonts/arial.ttf",
    "C:/Windows/Fonts/segoeui.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
]


def draw_centered_text(
    draw: ImageDraw.ImageDraw,
    y: int,
    text: str,
    font: ImageFont.FreeTypeFont | ImageFont.ImageFont,
    fill: str,
) -> int:
    bbox = draw.textbbox((0, 0), text, font=font)
    width = bbox[2] - bbox[0]
    height = bbox[3] - bbox[1]
    x = (CARD_WIDTH - width) // 2
    draw.text((x, y - bbox[1]), text, font=font, fill=fill)
    return y + height


def draw_five_stars(
    draw: ImageDraw.ImageDraw,
    center_y: int,
    count: int = 5,
    outer_r: int = 34,
    inner_r: int = 15,
    gap: int = 24,
    fill: str = GOLD,
) -> None:
    total_w = count * (outer_r * 2) + (count - 1) * gap
    start_x = (CARD_WIDTH - total_w) // 2 + outer_r
    for i in range(count):
        cx = start_x + i * (outer_r * 2 + gap)
        points: list[tuple[float, float]] = []
        for p in range(10):
            angle = math.radians(-90 + p * 36)
            radius = outer_r if p % 2 == 0 else inner_r
            points.append((cx + math.cos(angle) * radius, center_y + math.sin(angle) * radius))
        draw.polygon(points, fill=fill)


def build_qr_image(url: str, size: int) -> Image.Image:
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=12,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color=INK_BLACK, back_color=PURE_WHITE).convert("RGB")
    return img.resize((size, size), resample=Image.Resampling.NEAREST)


def generate_card(url: str, out_path: Path, title: str) -> Path:
    validated_url = validate_https_url(url)

    canvas = Image.new("RGB", (CARD_WIDTH, CARD_HEIGHT), INK_BLACK)
    draw = ImageDraw.Draw(canvas)

    # Top and bottom brand strips
    draw.rectangle([(0, 0), (CARD_WIDTH, 224)], fill=BLEED_RED)
    draw.rectangle([(0, CARD_HEIGHT - 196), (CARD_WIDTH, CARD_HEIGHT)], fill=BLEED_RED)

    # Crisp gold frame inside card margins
    draw.rectangle([(36, 36), (CARD_WIDTH - 36, CARD_HEIGHT - 36)], outline=GOLD, width=4)
    draw.rectangle([(50, 50), (CARD_WIDTH - 50, CARD_HEIGHT - 50)], outline=BONE_WHITE, width=1)

    font_brand = load_font(DISPLAY_FONTS, 88)
    font_sub = load_font(BODY_BOLD_FONTS, 28)
    font_eyebrow = load_font(BODY_BOLD_FONTS, 30)
    font_title = load_font(DISPLAY_FONTS, 64)
    font_body = load_font(BODY_FONTS, 32)
    font_footer_bold = load_font(BODY_BOLD_FONTS, 30)
    font_footer = load_font(BODY_FONTS, 26)

    # Header branding (comfortably inside the top frame lines)
    draw_centered_text(draw, 74, "BLEEDING INK", font_brand, BONE_WHITE)
    draw_centered_text(draw, 168, "T A T T O O I N G", font_sub, GOLD)

    # Call-to-action headline
    draw_centered_text(draw, 266, "LOVED YOUR INK?", font_eyebrow, BLEED_RED_BRIGHT)
    draw_centered_text(draw, 320, title.upper(), font_title, BONE_WHITE)

    # Gold divider rule
    draw.line([(260, 420), (CARD_WIDTH - 260, 420)], fill=GOLD, width=4)

    # High-contrast white QR container with generous quiet zone
    qr_box_size = 760
    qr_box_x = (CARD_WIDTH - qr_box_size) // 2
    qr_box_y = 475
    draw.rectangle(
        [(qr_box_x - 10, qr_box_y - 10), (qr_box_x + qr_box_size + 10, qr_box_y + qr_box_size + 10)],
        fill=GOLD,
    )
    draw.rectangle(
        [(qr_box_x, qr_box_y), (qr_box_x + qr_box_size, qr_box_y + qr_box_size)],
        fill=PURE_WHITE,
    )

    qr_img = build_qr_image(validated_url, 696)
    canvas.paste(qr_img, (qr_box_x + 32, qr_box_y + 32))

    # Vector 5-star row below QR box
    draw_five_stars(draw, center_y=1335)

    # Supporting copy
    draw_centered_text(draw, 1410, "Open your phone camera & scan the code above.", font_body, BONE_WHITE)
    draw_centered_text(
        draw,
        1462,
        "Thank you for supporting Johnstown tattoo artists.",
        font_body,
        GOLD,
    )

    # Footer contact block
    draw_centered_text(
        draw,
        CARD_HEIGHT - 150,
        "500 Galleria Dr · Johnstown, PA 15904",
        font_footer_bold,
        BONE_WHITE,
    )
    draw_centered_text(
        draw,
        CARD_HEIGHT - 98,
        "(215) 980-1386 · bleedinginktattoo.com",
        font_footer,
        BONE_WHITE,
    )

    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, format="PNG", optimize=True)
    return out_path


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate a 1200x1800 printable Bleeding Ink Google review QR counter card."
    )
    parser.add_argument("--url", required=True, help="HTTPS Google review URL to encode.")
    parser.add_argument(
        "--out",
        default="review-counter-card.png",
        help="Destination PNG file path (default: review-counter-card.png).",
    )
    parser.add_argument(
        "--title",
        default="SCAN TO LEAVE A REVIEW",
        help="Main card headline (default: SCAN TO LEAVE A REVIEW).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    try:
        saved = generate_card(args.url, Path(args.out), args.title)
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 2
    print(f"Saved {CARD_WIDTH}x{CARD_HEIGHT} QR counter card to {saved}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
