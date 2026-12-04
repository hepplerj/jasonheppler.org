# List available commands
default:
    @just --list

# Sync book log from micro.blog (dry run; pass --write to apply)
sync-books *ARGS:
    python3 scripts/sync-books.py {{ARGS}}

# Run local dev server
serve:
    hugo serve --port 1313 --buildDrafts --buildFuture --disableFastRender

# Build the site for production
build:
    rm -rf public/*
    hugo --cleanDestinationDir --minify
