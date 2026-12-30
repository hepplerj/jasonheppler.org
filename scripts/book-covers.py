#!/usr/bin/env python3
"""
Download covers for the {{< books-year >}} shortcode from Open Library.

Saves one JPEG per book, named by ISBN, in assets/images/books/. Tries the
book's own ISBN first, then other editions with the same title and author.
Books with a cover already are skipped, so a cover you add by hand
(<isbn>.jpg) stays. Books without one get a plain lettered cover on the page.

Look over what it downloads: another edition's cover can be the wrong one.

Usage:
    python3 scripts/book-covers.py 2026
"""

import json
import re
import sys
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).parent.parent
BOOKS_DIR = ROOT / "content" / "books"
COVERS_DIR = ROOT / "assets" / "images" / "books"
WORKERS = 4        # polite to Open Library, which limits requests
MIN_BYTES = 12000  # smaller files are thumbnails; look for a better one


def fetch(url):
    """Return the body, or None if there is nothing at the URL."""
    req = urllib.request.Request(url, headers={"User-Agent": "book-covers-script"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise


def books_read_in(year):
    for path in sorted(BOOKS_DIR.glob("*.md")):
        parts = path.read_text().split("---\n", 2)
        if len(parts) < 3:
            continue
        fm = parts[1]

        def get(key):
            m = re.search(rf"^{key}:[ \t]*(.+)$", fm, re.M)
            return m.group(1).strip().strip("\"'") if m else ""

        reads = re.search(r"^read_dates:\n((?:\s+-.*\n)+)", fm, re.M)
        dates = [get("date")] + re.findall(r"-\s*[\"']?(\d{4})", reads.group(1) if reads else "")
        if not any(d.startswith(year) for d in dates):
            continue
        if re.search(r"^\s*-\s*reading\s*$", fm, re.M) or not get("isbn"):
            continue
        yield {"isbn": get("isbn"), "title": get("title"), "author": get("author")}


def words(text):
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return re.findall(r"[a-z0-9]+", text.replace("'", ""))


def main_title(title):
    return words(re.split(r"[:(]", title)[0])


def other_edition(book):
    """Cover of another edition whose main title and author both match."""
    query = urllib.parse.urlencode({
        "title": " ".join(main_title(book["title"])),
        "author": re.split(r",| and ", book["author"])[0],
        "fields": "title,author_name,cover_i",
        "limit": 10,
    })
    docs = json.loads(fetch(f"https://openlibrary.org/search.json?{query}") or b"{}").get("docs", [])
    for doc in docs:
        authors = words(" ".join(doc.get("author_name", [])))
        if (doc.get("cover_i") and main_title(doc["title"]) == main_title(book["title"])
                and set(authors) & {w for w in words(book["author"]) if len(w) > 2}):
            return fetch(f"https://covers.openlibrary.org/b/id/{doc['cover_i']}-L.jpg?default=false")
    return None


def get_cover(book):
    path = COVERS_DIR / f"{book['isbn']}.jpg"
    if path.exists():
        return "have"
    try:
        image, source = fetch(f"https://covers.openlibrary.org/b/isbn/{book['isbn']}-L.jpg?default=false"), "saved"
        if not image or len(image) < MIN_BYTES:
            other = other_edition(book)
            if other and len(other) > len(image or b""):
                image, source = other, "saved (other edition)"
    except (OSError, ValueError) as e:
        return f"error: {e}"
    if not image or not image.startswith(b"\xff\xd8"):
        return "none found"
    path.write_bytes(image)
    return source


def main():
    if len(sys.argv) != 2 or not re.fullmatch(r"\d{4}", sys.argv[1]):
        sys.exit("usage: book-covers.py YEAR")
    books = list(books_read_in(sys.argv[1]))
    COVERS_DIR.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(WORKERS) as pool:
        for book, result in zip(books, pool.map(get_cover, books)):
            print(f"{result:22} {book['isbn']}  {book['title']}")


if __name__ == "__main__":
    main()
