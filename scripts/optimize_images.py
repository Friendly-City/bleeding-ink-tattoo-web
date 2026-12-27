#!/usr/bin/env python3
"""
Generate WebP companions for all local JPG/JPEG/PNG portfolio and studio images.

Recursively scans public/images/portfolio/ (including artist subfolders and
studio-isiah.jpg), applies EXIF orientation, converts to RGBA when alpha
transparency is present or RGB otherwise (stripping any embedded EXIF/GPS
metadata), and writes a sibling .webp file encoded with quality=82, method=6.
Prints per-file and total KB savings.

USAGE
=====
  python scripts/optimize_images.py
"""

from __future__ import annotations

import sys
from pathlib import Path
from PIL import Image, ImageOps

PROJECT = Path(__file__).resolve().parents[1]
PORTFOLIO_DIR = PROJECT / "public" / "images" / "portfolio"
SOURCE_EXTS = {".jpg", ".jpeg", ".png"}
WEBP_QUALITY = 82
WEBP_METHOD = 6


def convert_to_webp(src: Path) -> tuple[int, int, Path]:
    dest = src.with_suffix(".webp")
    orig_bytes = src.stat().st_size
    with Image.open(src) as im:
        transposed = ImageOps.exif_transpose(im)
        has_alpha = transposed.mode in ("RGBA", "LA") or (
            transposed.mode == "P" and "transparency" in transposed.info
        )
        clean = transposed.convert("RGBA" if has_alpha else "RGB")
        clean.save(dest, "WEBP", quality=WEBP_QUALITY, method=WEBP_METHOD)
    return orig_bytes, dest.stat().st_size, dest


def main() -> int:
    if not PORTFOLIO_DIR.exists():
        print(f"ERROR: portfolio image directory not found: {PORTFOLIO_DIR}", file=sys.stderr)
        return 1

    sources = sorted(
        p for p in PORTFOLIO_DIR.rglob("*") if p.is_file() and p.suffix.lower() in SOURCE_EXTS
    )
    if not sources:
        print(f"No JPG/JPEG/PNG images found under {PORTFOLIO_DIR}")
        return 0

    total_orig = 0
    total_webp = 0

    for src in sources:
        orig_b, webp_b, dest = convert_to_webp(src)
        total_orig += orig_b
        total_webp += webp_b
        delta_pct = ((orig_b - webp_b) / orig_b * 100.0) if orig_b > 0 else 0.0
        print(
            f"[ok] {src.relative_to(PROJECT)} -> {dest.name}: "
            f"{orig_b / 1024:.1f} KB -> {webp_b / 1024:.1f} KB ({delta_pct:+.1f}%)"
        )

    saved_kb = (total_orig - total_webp) / 1024
    saved_pct = ((total_orig - total_webp) / total_orig * 100.0) if total_orig > 0 else 0.0
    print(
        f"\nOptimized {len(sources)} images: "
        f"{total_orig / 1024:.1f} KB -> {total_webp / 1024:.1f} KB "
        f"(saved {saved_kb:.1f} KB, {saved_pct:.1f}%)"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
