#!/usr/bin/env python3
"""Count my Bluesky posts per month (own posts and replies, not reposts) into data/bluesky.json.

Feeds the chart on /tweets/. Uses Bluesky's public API; no login needed.
Run: just bluesky   (or: python3 scripts/bluesky-counts.py [handle])
"""
import collections, json, sys, urllib.parse, urllib.request

handle = sys.argv[1] if len(sys.argv) > 1 else "jasonheppler.org"
url = "https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed"
counts, cursor = collections.Counter(), None
while True:
    q = {"actor": handle, "limit": 100, "filter": "posts_with_replies"}
    if cursor:
        q["cursor"] = cursor
    req = urllib.request.Request(f"{url}?{urllib.parse.urlencode(q)}", headers={"User-Agent": "site-stats"})
    page = json.load(urllib.request.urlopen(req, timeout=30))
    for item in page["feed"]:
        if "reason" not in item:  # a "reason" means a repost of someone else's post
            counts[item["post"]["record"]["createdAt"][:7]] += 1
    cursor = page.get("cursor")
    if not cursor or not page["feed"]:
        break

rows = [{"month": m, "count": n} for m, n in sorted(counts.items())]
json.dump(rows, open("data/bluesky.json", "w"), indent=2)
print(f"{sum(counts.values())} posts across {len(rows)} months → data/bluesky.json")
