"""List the tags used in posts, most used first. Run from the repository root."""
import re
from collections import Counter
from pathlib import Path


def tags(text):
    parts = re.split(r"^---\s*$", text, maxsplit=2, flags=re.M)
    m = re.search(r"^tags:[ \t]*(.*)((?:\n[ \t]*- .*)*)", parts[1], re.M) if len(parts) == 3 else None
    if not m:
        return []
    found = m[1].strip("[] ").split(",") + re.findall(r"- (.*)", m[2])
    return [t for t in (f.strip(" \t\"'") for f in found) if t]


assert tags("---\ntags: [a, \"b\"]\n---\n") == ["a", "b"]
assert tags("---\ntags:\n  - a\n- b\ntitle: x\n---\n- c\n") == ["a", "b"]
assert tags("---\ntags: []\n---\n") == []

if __name__ == "__main__":
    files = [f for s in ("blog", "microblog") for f in Path("content", s).rglob("*.md")]
    for tag, n in Counter(t for f in files for t in tags(f.read_text())).most_common():
        print(f"{n:4} {tag}")
