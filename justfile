# List available commands
default:
    @just --list

# Sync book log from micro.blog (dry run; pass --write to apply)
sync-books *ARGS:
    python3 scripts/sync-books.py {{ARGS}}

# Download covers for the books read in a year: just book-covers 2026
book-covers YEAR:
    python3 scripts/book-covers.py {{YEAR}}

# New essay draft: just post "Title"
post TITLE: (_new "blog" TITLE)

# New microblog draft: just note "Title"
note TITLE: (_new "microblog" TITLE)

[positional-arguments]
_new SECTION TITLE:
    #!/usr/bin/env bash
    set -euo pipefail
    slug=$(python3 -c 'import re,sys,unicodedata as u; t=u.normalize("NFKD",re.sub("[\\x27\\u2019]","",sys.argv[1])).encode("ascii","ignore").decode().lower(); print(re.sub(r"[^a-z0-9]+","-",t).strip("-"))' "$2")
    dir="$1/$(date +%F)-$slug"
    BLOG_TITLE="$2" hugo new content "$dir"
    ${VISUAL:-${EDITOR:-open}} "content/$dir/index.md"

# Refresh Bluesky and micro.blog monthly post counts for the /tweets/ chart
counts:
    python3 scripts/post-counts.py

# Rebuild the local copy of Observable Plot: just vendor-plot 0.6.19
vendor-plot VERSION:
    scripts/vendor-plot.sh {{VERSION}}

# Run local dev server
serve:
    hugo serve --port 1313 --buildDrafts --buildFuture --disableFastRender

# Build the site for production
build:
    rm -rf public/*
    hugo --cleanDestinationDir --minify
