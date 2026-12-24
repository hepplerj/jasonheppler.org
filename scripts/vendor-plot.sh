#!/usr/bin/env bash
# Build Observable Plot, D3 included, into one file served from this site.
# Usage: scripts/vendor-plot.sh 0.6.19
# Needs Node, but only when run: the output is committed and Hugo just serves it.
set -euo pipefail

version="$1"
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Give an exact version, like 0.6.19" >&2; exit 1; }

lib="$(cd "$(dirname "$0")/.." && pwd)/assets/javascripts/lib"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"

echo '{"private": true}' > package.json
npm install --ignore-scripts --no-audit --no-fund --silent "@observablehq/plot@$version"
npm install --ignore-scripts --no-audit --no-fund --silent --prefix build esbuild@0.25.12
echo 'export * from "@observablehq/plot";' > entry.js

name="plot-$version"
build/node_modules/.bin/esbuild entry.js --bundle --minify --format=esm --target=es2020 --log-level=warning \
  --banner:js="/* Observable Plot $version with D3. Built by scripts/vendor-plot.sh. Licenses: $name.LICENSES.txt */" \
  --outfile="$name.min.js"

find node_modules -iname 'license*' -type f | LC_ALL=C sort | while read -r f; do
  printf '==== %s ====\n\n' "$(dirname "${f#node_modules/}")"
  cat "$f"
  printf '\n\n'
done > "$name.LICENSES.txt"

mkdir -p "$lib"
rm -f "$lib"/plot-*
mv "$name.min.js" "$name.LICENSES.txt" "$lib/"
echo "Wrote assets/javascripts/lib/$name.min.js"
