#!/usr/bin/env python3
"""
Pre-sale / pitch Instagram photo puller using a persistent Chromium browser profile.

Why this beats manual Cookie-Editor JSON exports (scripts/cookies/active.json):
  1. Sign into your OWN Instagram account ONCE in a normal Chromium window (`--login`).
  2. Chromium stores & naturally refreshes the session in `scripts/.ig_profile/`
     (gitignored, local-only) — no Cookie-Editor extension, no manual JSON exports,
     no 30-day cookie-jar juggling.
  3. Preserves real `/p/` photo posts (instead of forcing everything to `/reel/`),
     prioritizing crisp photo posts over text-heavy vertical Reels.
  4. Saves raw pulled images + `manifest.json` into `scripts/.ig_staging/<artist>/`
     (gitignored) so you can delete flyers/memes in File Explorer, then run
     `scripts/import_photos.py` to EXIF-strip, crop to 900x900, and update portfolio.ts.

USAGE
=====
  # One-time login (opens Chromium; sign into your IG account, then close window)
  python scripts/pull_ig_photos.py --login

  # Pull latest photo posts from an artist profile into scripts/.ig_staging/<artist>/
  python scripts/pull_ig_photos.py --artist isiah-jackson --max-posts 18
  python scripts/pull_ig_photos.py --artist courtney-fetzer --max-posts 18

  # Or pull ONLY cherry-picked post/reel URLs you copied from Instagram
  python scripts/pull_ig_photos.py --artist isiah-jackson --urls https://www.instagram.com/p/ABC123/ https://www.instagram.com/p/DEF456/

  # After deleting any non-tattoo flyers from scripts/.ig_staging/<artist>/, import cleanly:
  python scripts/import_photos.py --source scripts/.ig_staging/isiah --artist isiah-jackson --style "Black & Grey" --write
"""

from __future__ import annotations

import argparse
import asyncio
import html as html_lib
import json
import re
import sys
from datetime import datetime
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
PROFILE_DIR = PROJECT / "scripts" / ".ig_profile"
STAGING_ROOT = PROJECT / "scripts" / ".ig_staging"

ARTISTS = {
    "isiah-jackson":   {"username": "ibleedink_600",  "dir": "isiah"},
    "courtney-fetzer": {"username": "courtneyfetzer", "dir": "courtney"},
}

POST_LINK_RE = re.compile(r"/(p|reel|reels)/([A-Za-z0-9_-]+)")


def extract_post_links(html: str, prefer_photos: bool = True) -> list[tuple[str, str, str]]:
    """Return deduplicated list of (kind, shortcode, canonical_url)."""
    seen: set[str] = set()
    posts: list[tuple[str, str, str]] = []
    reels: list[tuple[str, str, str]] = []

    for kind_raw, shortcode in POST_LINK_RE.findall(html):
        if shortcode in seen:
            continue
        seen.add(shortcode)
        kind = "post" if kind_raw == "p" else "reel"
        url = f"https://www.instagram.com/{'p' if kind == 'post' else 'reel'}/{shortcode}/"
        if kind == "post":
            posts.append((kind, shortcode, url))
        else:
            reels.append((kind, shortcode, url))

    return (posts + reels) if prefer_photos else (reels + posts)


def parse_caption(html: str) -> str:
    m = re.search(r'<meta\s+property="og:description"\s+content="([^"]+)"', html)
    if not m:
        return ""
    return re.sub(r"\s+", " ", html_lib.unescape(m.group(1))).strip()[:300]


def parse_og_image(html: str) -> str | None:
    for pat in (
        r'<meta\s+property="og:image"\s+content="([^"]+)"',
        r'<meta\s+content="([^"]+)"\s+property="og:image"',
    ):
        m = re.search(pat, html)
        if m:
            return html_lib.unescape(m.group(1))
    return None


async def run_login() -> int:
    from playwright.async_api import async_playwright

    PROFILE_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Opening Chromium with persistent profile: {PROFILE_DIR}")
    print("Log into your Instagram account in the browser window, then close the window when done.")

    async with async_playwright() as p:
        ctx = await p.chromium.launch_persistent_context(
            user_data_dir=str(PROFILE_DIR),
            headless=False,
            viewport={"width": 1280, "height": 860},
        )
        page = ctx.pages[0] if ctx.pages else await ctx.new_page()
        await page.goto("https://www.instagram.com/", wait_until="domcontentloaded")
        try:
            await page.wait_for_event("close", timeout=0)
        except Exception:
            pass
        await ctx.close()

    print("Session saved in scripts/.ig_profile/ (gitignored). You can now run --artist <slug>.")
    return 0


async def pull_media(
    artist_key: str,
    max_posts: int,
    explicit_urls: list[str] | None,
    headless: bool,
    photos_only: bool,
) -> int:
    from playwright.async_api import async_playwright

    if not PROFILE_DIR.exists():
        print("No saved browser session yet. Run once first:\n  python scripts/pull_ig_photos.py --login")
        return 1

    artist = ARTISTS[artist_key]
    staging_dir = STAGING_ROOT / artist["dir"]
    staging_dir.mkdir(parents=True, exist_ok=True)

    async with async_playwright() as p:
        ctx = await p.chromium.launch_persistent_context(
            user_data_dir=str(PROFILE_DIR),
            headless=headless,
            viewport={"width": 1280, "height": 900},
        )
        page = ctx.pages[0] if ctx.pages else await ctx.new_page()

        # Check login status cleanly
        if explicit_urls:
            targets: list[tuple[str, str, str]] = []
            for raw in explicit_urls:
                m = POST_LINK_RE.search(raw)
                if not m:
                    print(f"  [skip] unrecognized IG URL: {raw}")
                    continue
                kind = "post" if m.group(1) == "p" else "reel"
                sc = m.group(2)
                targets.append((kind, sc, f"https://www.instagram.com/{'p' if kind == 'post' else 'reel'}/{sc}/"))
        else:
            profile_url = f"https://www.instagram.com/{artist['username']}/"
            print(f"Visiting {profile_url} using saved session...")
            await page.goto(profile_url, wait_until="domcontentloaded", timeout=30000)
            await page.wait_for_timeout(2500)

            if "/accounts/login" in page.url:
                print("Instagram session needs re-login. Run:\n  python scripts/pull_ig_photos.py --login")
                await ctx.close()
                return 2

            for _ in range(4):
                await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
                await page.wait_for_timeout(1500)

            profile_html = await page.content()
            targets = extract_post_links(profile_html, prefer_photos=True)
            if photos_only:
                targets = [t for t in targets if t[0] == "post"]
            targets = targets[:max_posts]
            print(f"Found {len(targets)} candidate items ({sum(1 for t in targets if t[0] == 'post')} photo posts, {sum(1 for t in targets if t[0] == 'reel')} reels).")

        manifest: list[dict] = []
        saved_count = 0

        for kind, shortcode, url in targets:
            caption = ""
            best_bytes: bytes | None = None
            try:
                await page.goto(url, wait_until="domcontentloaded", timeout=25000)
                await page.wait_for_timeout(1800)
                page_html = await page.content()
                caption = parse_caption(page_html)

                # Prefer clean full-resolution DOM images / video posters from the PRIMARY
                # post/reel container only (ignoring suggested Explore reels further down
                # the page). Fall back to og:image only if no clean primary HD image exists.
                dom_urls = await page.evaluate(
                    """() => {
                        const out = [];
                        const firstVideo = document.querySelector('main video, article video, video');
                        if (firstVideo && firstVideo.poster) out.push(firstVideo.poster);

                        // Scope to the primary post/reel container near the top of the viewport
                        const primaryRoot =
                            document.querySelector('article') ||
                            (firstVideo ? firstVideo.closest('div[role="presentation"], section, main') : null) ||
                            document.querySelector('main') ||
                            document;

                        const imgs = [...primaryRoot.querySelectorAll('img[src]')].filter((img) => {
                            if (img.naturalWidth < 400 || img.naturalHeight < 400) return false;
                            const rect = img.getBoundingClientRect();
                            // Must sit inside the primary viewport area, not a suggested reel below
                            return rect.width >= 200 && rect.top >= -100 && rect.top < 700;
                        });
                        imgs.sort((a, b) => (b.naturalWidth * b.naturalHeight) - (a.naturalWidth * a.naturalHeight));
                        for (const img of imgs.slice(0, 3)) {
                            if (img.src) out.push(img.src);
                        }
                        return out;
                    }"""
                )
                candidate_urls: list[str] = []
                for u in dom_urls:
                    if isinstance(u, str) and u not in candidate_urls:
                        candidate_urls.append(u)
                og_img = parse_og_image(page_html)
                if og_img and og_img not in candidate_urls:
                    candidate_urls.append(og_img)

                best_score = 0
                for idx_c, img_url in enumerate(candidate_urls):
                    if not img_url.startswith("http"):
                        continue
                    resp = await ctx.request.get(img_url, timeout=15000)
                    if not resp.ok:
                        continue
                    data = await resp.body()
                    if len(data) < 20_000:
                        continue
                    # Penalize og:image fallback slightly so a clean HD DOM image always wins
                    is_og_fallback = img_url == og_img and idx_c == len(candidate_urls) - 1 and len(candidate_urls) > 1
                    score = len(data) // (4 if is_og_fallback else 1)
                    if score > best_score:
                        best_score = score
                        best_bytes = data
                        if not is_og_fallback and len(data) >= 80_000:
                            break

                # If only a low-res (<60 KB) og:image thumbnail was available and a <video>
                # element is playing cleanly on screen, capture a crisp video frame directly.
                if (best_bytes is None or len(best_bytes) < 60_000) and kind == "reel":
                    try:
                        vid = page.locator("main video, article video, video").first
                        if await vid.count() > 0:
                            await page.evaluate(
                                """() => {
                                    const v = document.querySelector('main video, article video, video');
                                    if (v) { v.muted = true; v.pause(); }
                                }"""
                            )
                            await page.wait_for_timeout(400)
                            shot = await vid.screenshot(type="jpeg", quality=92)
                            if len(shot) > (len(best_bytes) if best_bytes else 0):
                                best_bytes = shot
                    except Exception:
                        pass
            except Exception as e:
                print(f"  [warn] {shortcode} failed: {e}")

            if not best_bytes:
                print(f"  [skip] {kind}/{shortcode}: no canonical image found")
                continue

            out_name = f"{kind}_{shortcode}.jpg"
            out_path = staging_dir / out_name
            out_path.write_bytes(best_bytes)
            saved_count += 1
            print(f"  [ok] {out_name} ({len(best_bytes)/1024:.1f} KB) — {caption[:60]}")
            manifest.append({
                "shortcode": shortcode,
                "kind": kind,
                "url": url,
                "file": out_name,
                "bytes": len(best_bytes),
                "caption": caption,
                "pulled_at": datetime.now().isoformat(timespec="seconds"),
            })

        await ctx.close()

    (staging_dir / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"\nSaved {saved_count} images to {staging_dir}")
    print("Next steps:")
    print(f"  1. Open {staging_dir} and delete any flyers, memes, or blurry frames.")
    print(f"  2. Run: python scripts/import_photos.py --source \"{staging_dir}\" --artist {artist_key} --style \"Black & Grey\" --write")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Pull IG portfolio images using persistent Chromium profile")
    ap.add_argument("--login", action="store_true", help="Open Chromium once to sign into your IG account")
    ap.add_argument("--artist", choices=list(ARTISTS), help="Artist slug to pull")
    ap.add_argument("--max-posts", type=int, default=18, help="Maximum posts to pull from profile")
    ap.add_argument("--urls", nargs="+", help="Explicit cherry-picked IG post/reel URLs to pull")
    ap.add_argument("--photos-only", action="store_true", help="Skip /reel/ links and pull /p/ photo posts only")
    ap.add_argument("--show-browser", action="store_true", help="Run Chromium visibly instead of headless")
    args = ap.parse_args()

    if args.login:
        return asyncio.run(run_login())

    if not args.artist:
        ap.error("Specify --login or --artist <isiah-jackson|courtney-fetzer>")

    return asyncio.run(
        pull_media(
            artist_key=args.artist,
            max_posts=args.max_posts,
            explicit_urls=args.urls,
            headless=not args.show_browser,
            photos_only=args.photos_only,
        )
    )


if __name__ == "__main__":
    sys.exit(main())
