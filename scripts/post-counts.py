#!/usr/bin/env python3
"""Monthly post counts for the chart on /tweets/: data/bluesky.json and data/microblog.json.

Both sources are public; no login needed. Runs before each Cloudflare build. If a source
can't be reached, its committed file is left as it is, so a deploy never fails over this.
Run: just counts
"""
import collections, json, urllib.parse, urllib.request

UA = {"User-Agent": "site-stats"}


def get(url):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30))


def bluesky(handle="jasonheppler.org"):
    """Own posts and replies, not reposts."""
    months, cursor = [], None
    while True:
        q = {"actor": handle, "limit": 100, "filter": "posts_with_replies"}
        if cursor:
            q["cursor"] = cursor
        page = get("https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?" + urllib.parse.urlencode(q))
        months += [i["post"]["record"]["createdAt"][:7] for i in page["feed"] if "reason" not in i]
        cursor = page.get("cursor")
        if not cursor or not page["feed"]:
            return months


def microblog(site="https://updates.jasonheppler.org"):
    """Every post on the micro.blog site, from its full archive feed."""
    return [i["date_published"][:7] for i in get(site + "/archive/index.json")["items"]]


for name, fetch in [("bluesky", bluesky), ("microblog", microblog)]:
    try:
        counts = collections.Counter(fetch())
    except Exception as e:  # network or API trouble: keep the committed file
        print(f"{name}: skipped ({e}); keeping data/{name}.json")
        continue
    rows = [{"month": m, "count": n} for m, n in sorted(counts.items())]
    with open(f"data/{name}.json", "w") as f:
        json.dump(rows, f, indent=2)
    print(f"{name}: {sum(counts.values())} posts across {len(rows)} months")
