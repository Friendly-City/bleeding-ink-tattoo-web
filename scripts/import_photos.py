#!/usr/bin/env python3
"""
Clean camera-roll / Google Drive photo importer for Bleeding Ink portfolio.

Replaces brittle Instagram cookie scraping for portfolio updates:
  1. Accepts original camera-roll JPG/PNG/WebP photos (e.g. from a synced
     Google Drive folder, AirDrop, or ZIP sent by Isiah/Courtney).
  2. Respects EXIF rotation, strips ALL EXIF/GPS metadata (client privacy),
     center-crops to crisp 900x900 progressive JPEG (quality 84) and saves a
     sibling WebP companion (quality 82, method 6).
  3. Writes into public/images/portfolio/<artist>/ and outputs ready-to-review
     TypeScript PortfolioPiece entries (or appends them with --write).

USAGE
=====
  python scripts/import_photos.py --source "C:/Path/To/Photos" --artist courtney-fetzer --style "Custom"
  python scripts/import_photos.py --source "C:/Path/To/Photos" --artist isiah-jackson --style "Coverup" --placement "Forearm" --write
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path
from PIL import Image, ImageOps

PROJECT = Path(__file__).resolve().parents[1]
PORTFOLIO_DIR = PROJECT / "public" / "images" / "portfolio"
DATA_FILE = PROJECT / "src" / "data" / "portfolio.ts"

ARTIST_DIRS = {
    "isiah-jackson": "isiah",
    "courtney-fetzer": "courtney",
}

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def slugify(text: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9]+", "-", text).strip("-").lower()
    return s[:48] or "tattoo-piece"


def title_from_stem(stem: str) -> str:
    cleaned = re.sub(r"[_-]+", " ", stem).strip()
    return " ".join(w.capitalize() for w in cleaned.split()) or "Custom Tattoo Piece"


def process_image(src: Path, dest: Path, size: int = 900) -> tuple[int, int, int, tuple[int, int]]:
    orig_bytes = src.stat().st_size
    webp_dest = dest.with_suffix(".webp")
    with Image.open(src) as im:
        # Apply phone orientation before stripping EXIF
        im = ImageOps.exif_transpose(im).convert("RGB")
        orig_dims = im.size
        fitted = ImageOps.fit(im, (size, size), method=Image.Resampling.LANCZOS)
        # Save fresh RGB pixels with zero EXIF/GPS metadata (JPEG + WebP companion)
        dest.parent.mkdir(parents=True, exist_ok=True)
        fitted.save(dest, "JPEG", quality=84, optimize=True, progressive=True)
        fitted.save(webp_dest, "WEBP", quality=82, method=6)
    return orig_bytes, dest.stat().st_size, webp_dest.stat().st_size, orig_dims


def main() -> int:
    ap = argparse.ArgumentParser(description="Optimize & import clean camera-roll portfolio photos")
    ap.add_argument("--source", required=True, help="Folder containing original photos")
    ap.add_argument("--artist", required=True, choices=list(ARTIST_DIRS), help="Artist slug")
    ap.add_argument("--style", default="Custom", help="Tattoo style tag (e.g. Black & Grey, Color, Coverup)")
    ap.add_argument("--placement", default="Forearm", help="Default placement label")
    ap.add_argument("--size-label", default="5×7", help="Default size label (e.g. 5×7)")
    ap.add_argument("--write", action="store_true", help="Append generated entries to src/data/portfolio.ts")
    ap.add_argument("--dry-run", action="store_true", help="Preview files without writing")
    args = ap.parse_args()

    src_dir = Path(args.source).expanduser().resolve()
    if not src_dir.exists() or not src_dir.is_dir():
        print(f"ERROR: source directory not found: {src_dir}", file=sys.stderr)
        return 1

    images = sorted(p for p in src_dir.iterdir() if p.is_file() and p.suffix.lower() in IMAGE_EXTS)
    if not images:
        print(f"No JPG/PNG/WebP images found in {src_dir}")
        return 0

    artist_sub = ARTIST_DIRS[args.artist]
    dest_dir = PORTFOLIO_DIR / artist_sub
    snippets: list[str] = []
    total_in = 0
    total_out = 0
    total_webp = 0

    for img_path in images:
        slug = slugify(img_path.stem)
        dest_name = f"{slug}.jpg"
        dest_path = dest_dir / dest_name
        piece_id = f"{artist_sub}-{slug}"
        title = title_from_stem(img_path.stem)

        if args.dry_run:
            print(f"[dry-run] {img_path.name} -> public/images/portfolio/{artist_sub}/{dest_name} + .webp (id={piece_id})")
            continue

        orig_b, new_b, webp_b, (w, h) = process_image(img_path, dest_path)
        total_in += orig_b
        total_out += new_b
        total_webp += webp_b
        warn = " [WARN: low-res <600px]" if min(w, h) < 600 else ""
        print(
            f"[ok] {img_path.name} ({w}x{h}, {orig_b/1024:.1f} KB) -> "
            f"{dest_path.relative_to(PROJECT)} ({new_b/1024:.1f} KB) + "
            f".webp ({webp_b/1024:.1f} KB){warn}"
        )

        snippets.append(
            f"  {{\n"
            f'    id: "{piece_id}",\n'
            f'    title: "{title}",\n'
            f'    style: "{args.style}",\n'
            f'    artist: "{args.artist}",\n'
            f'    description: "Custom {args.style.lower()} tattoo inked at Bleeding Ink in the Johnstown Galleria.",\n'
            f'    placement: "{args.placement}",\n'
            f'    sizeInches: "{args.size_label}",\n'
            f'    imageUrl: "/images/portfolio/{artist_sub}/{dest_name}",\n'
            f'    svgStyle: "rose",\n'
            f'    accent: "#8B0000",\n'
            f"  }},\n"
        )

    if args.dry_run:
        return 0

    print(
        f"\nProcessed {len(snippets)} photos: "
        f"{total_in/1024:.1f} KB -> {total_out/1024:.1f} KB JPG / "
        f"{total_webp/1024:.1f} KB WebP (EXIF stripped)."
    )

    if args.write and snippets:
        text = DATA_FILE.read_text(encoding="utf-8")
        added = 0
        for snip in snippets:
            id_match = re.search(r'id:\s*"([^"]+)"', snip)
            if id_match and id_match.group(1) in text:
                print(f"Skipping existing id: {id_match.group(1)}")
                continue
            text = text.replace("\n];", "\n" + snip + "];", 1)
            added += 1
        DATA_FILE.write_text(text, encoding="utf-8")
        print(f"Appended {added} new entries to {DATA_FILE.relative_to(PROJECT)}. Run `npm test` to verify!")
    elif snippets:
        print("\nGenerated entries (pass --write to append to src/data/portfolio.ts):\n")
        print("".join(snippets))

    return 0


if __name__ == "__main__":
    sys.exit(main())
