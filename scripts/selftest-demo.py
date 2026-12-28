"""Self-test the bleeding-ink website (local or deployed).

Hits every page, favicon/OG raster assets, and SEO endpoints. Prints pass/fail summary.

Usage:
  python scripts/selftest-demo.py
  python scripts/selftest-demo.py --url http://127.0.0.1:3009
"""
import argparse
import sys
import time
import urllib.error
import urllib.request

DEFAULT_URL = "https://bleeding-ink-tattoo-web.inquiry-970.workers.dev"

# (path, must_contain_substrings_or_None)
ROUTES = [
    ("/",                       ["Bleeding Ink", "Book Now", "Johnstown"]),
    ("/artists",                ["Isiah Jackson", "Courtney Fetzer"]),
    ("/artists/isiah-jackson",  ["Isiah Jackson", "Owner"]),
    ("/artists/courtney-fetzer",["Courtney Fetzer", "Apprentice"]),
    ("/services",               ["Tattoo", "Custom", "Coverups"]),
    ("/coverups",               ["Coverup Tattoos", "coverup", '"@type":"FAQPage"']),
    ("/portfolio",              ["Nosferatu", "Portfolio"]),
    ("/flash",                  ["WALK-INS", "walk-in", "Bleeding Ink"]),
    ("/gift-cards",             ["gift certificate", "$65", "Galleria"]),
    ("/faq",                    ["FAQ", "walk-in", "deposit", 'id="q1"']),
    ("/book",                   ["consultation", "deposit", "Isiah"]),
    ("/contact",                ["Contact", "215", "Tuesday"]),
    ("/aftercare",              ["aftercare", "24", "healing", "Healing Stage Tracker", "Where are you in healing?", "Tattoo date"]),
    ("/guides",                 ["TATTOO GUIDES", "/guides/first-tattoo-johnstown", "/guides/coverup-tattoo-guide", "/guides/tattoo-pricing-explained"]),
    ("/guides/first-tattoo-johnstown", ["Your First Tattoo in Johnstown, PA", '"@type":"Article"']),
    ("/guides/coverup-tattoo-guide",   ["Coverup Tattoo Guide: What Actually Works", '"@type":"Article"']),
    ("/guides/tattoo-pricing-explained", ["How Tattoo Pricing Works in Johnstown, PA", '"@type":"Article"']),
    ("/legal",                  ["Privacy", "Terms", "18+"]),
    ("/pricing",                ["Pricing", "deposit", "consultation"]),
    ("/about",                  ["About", "Johnstown Galleria"]),
    ("/sitemap.xml",            ["<urlset", "bleedinginktattoo.com", "/og/default.png", "/coverups", "/flash", "/gift-cards", "/guides"]),
    ("/robots.txt",             ["User-Agent", "Sitemap"]),
    ("/og/default.png",         None),
    ("/favicon.ico",            None),
    ("/icons/apple-touch-icon.png", None),
    ("/icons/logo.png",         None),
    ("/images/portfolio/isiah/leopard-sleeve.webp", None),
]


def fetch(base_url: str, path: str):
    req = urllib.request.Request(base_url.rstrip("/") + path, headers={"User-Agent": "self-test/2.0"})
    try:
        r = urllib.request.urlopen(req, timeout=20)
        raw = r.read()
        return r.status, raw, r.headers.get("content-type", "")
    except urllib.error.HTTPError as e:
        return e.code, b"", ""
    except Exception as e:
        return 0, f"ERR: {e}".encode(), ""


def main():
    parser = argparse.ArgumentParser(description="Smoke-test all routes and assets")
    parser.add_argument("--url", default=DEFAULT_URL, help="Base URL to test")
    args = parser.parse_args()

    start = time.time()
    results = []
    for path, must in ROUTES:
        status, raw, content_type = fetch(args.url, path)
        ok = status == 200 and len(raw) > 0
        body = raw.decode(errors="replace") if must else ""
        if ok and must:
            ok = all(m in body for m in must)
        is_webp_mime_invalid = ok and path.endswith(".webp") and "image/webp" not in content_type.lower()
        is_webp_header_invalid = ok and path.endswith(".webp") and not (len(raw) >= 12 and raw[:4] == b"RIFF" and raw[8:12] == b"WEBP")
        if is_webp_mime_invalid or is_webp_header_invalid:
            ok = False
        marker = "PASS" if ok else "FAIL"
        miss = ""
        if not ok:
            if is_webp_mime_invalid:
                miss = f" (unexpected WebP Content-Type: {content_type!r})"
            elif is_webp_header_invalid:
                miss = " (invalid WebP header)"
            elif status == 200 and must:
                miss = " (missing: " + ",".join(m for m in must if m not in body) + ")"
            elif status == 0:
                miss = f" ({raw.decode(errors='replace')})"
            else:
                miss = f" (HTTP {status})"
        print(f"  [{marker}] {path}{miss}")
        results.append((marker, path))

    # JSON-LD + security header checks on /
    req = urllib.request.Request(args.url.rstrip("/") + "/", headers={"User-Agent": "self-test/2.0"})
    try:
        r = urllib.request.urlopen(req, timeout=20)
        body = r.read().decode(errors="replace")
        has_jsonld = "TattooParlor" in body and "GeoCoordinates" in body
        marker = "PASS" if has_jsonld else "FAIL"
        print(f"  [{marker}] / contains TattooParlor + GeoCoordinates JSON-LD")
        results.append((marker, "/ JSON-LD"))

        nosniff = r.headers.get("x-content-type-options", "").lower() == "nosniff"
        marker = "PASS" if nosniff else "FAIL"
        print(f"  [{marker}] / serves X-Content-Type-Options: nosniff")
        results.append((marker, "/ security headers"))
    except Exception as e:
        print(f"  [FAIL] / metadata/headers check ({e})")
        results.append(("FAIL", "/ metadata"))

    passed = sum(1 for r, _ in results if r == "PASS")
    elapsed = time.time() - start
    print()
    print(f"=== {passed}/{len(results)} checks passed in {elapsed:.1f}s ===")
    if passed != len(results):
        sys.exit(1)


if __name__ == "__main__":
    main()
