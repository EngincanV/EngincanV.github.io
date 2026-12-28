#!/usr/bin/env python3
"""Checks that every URL in tools/old-urls.txt still works.

  python3 tools/check-urls.py                              files in this folder, resolved like GitHub Pages
  python3 tools/check-urls.py https://engincanv.github.io  a running site
"""
import concurrent.futures, pathlib, sys, urllib.error, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
# Served by the old site but not pages: Jekyll leftovers that were removed on purpose.
REMOVED = {
    "/README.md": "still in the repo, no longer the same text",
    "/about.md": "source of /about",
    "/plainwhite.gemspec": "theme package file",
    "/dark.png": "theme preview image, used by no page",
    "/screenshot.png": "theme preview image, used by no page",
    "/search.json": "search index of the old home page",
    "/zamanin-izinde-kisa-turk-tarihi/audio/CREDITS.html": "made by Jekyll from CREDITS.md, which is still served",
}

def local(url):
    path = ROOT / urllib.parse.unquote(url).lstrip("/")
    return any(p.is_file() for p in (path, path / "index.html", path.with_name(path.name + ".html")))

def remote(base):
    def check(url):
        for _ in range(3):  # a dropped connection is not a missing page
            try:
                return urllib.request.urlopen(base.rstrip("/") + url, timeout=30).status == 200
            except urllib.error.HTTPError:
                return False
            except OSError:
                continue
        return False
    return check

old = [l for l in (ROOT / "tools/old-urls.txt").read_text().splitlines() if l and not l.startswith("#")]
kept = [u for u in old if u not in REMOVED]
check = remote(sys.argv[1]) if len(sys.argv) > 1 else local
with concurrent.futures.ThreadPoolExecutor(6) as pool:
    missing = [u for u, ok in zip(kept, pool.map(check, kept)) if not ok]

print(f"Old URLs: {len(old)}  checked: {len(kept)}  removed on purpose: {len(old) - len(kept)}")
for url, why in REMOVED.items():
    print(f"  removed  {url}  ({why})")
for url in missing:
    print(f"  MISSING  {url}")
print(f"Missing: {len(missing)}")
sys.exit(1 if missing else 0)
