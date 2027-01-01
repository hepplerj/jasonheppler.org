# AGENTS.md

Guidance for coding agents working in this repository: jasonheppler.org, a Hugo static site.

## Commands

```bash
just serve          # Local server at localhost:1313, with drafts and future posts
just build          # Production build into public/
just post "Title"   # New essay draft in content/blog/
just note "Title"   # New short post draft in content/microblog/
just sync-books     # Sync the reading log from micro.blog (dry run; --write applies)
just book-covers 2026  # Fetch covers for the books-year shortcode
just counts         # Refresh the post counts behind /tweets/
just vendor-plot 0.6.19  # Rebuild the local copy of Observable Plot (needs Node)
```

Cloudflare Pages builds and deploys every push to `main`. Its Hugo version is the `HUGO_VERSION` variable in the Cloudflare dashboard, set separately for production and preview; keep both in step with local Hugo.

Hugo must be the extended edition, 0.158 or later. The site needs no Node.

## Project board

Work is tracked on the `jasonheppler.org` board: owner `hepplerj`, project number `1`, <https://github.com/users/hepplerj/projects/1>. Its statuses are `Todo`, `In Progress`, and `Done`. New issues are not added automatically, so add each one. Closing an issue moves it to `Done`.

## Content

- `content/blog/`: essays
- `content/microblog/`: short posts and links
- `content/books/`: reading log
- `content/publications/`, `content/courses/`, `content/projects/`, `content/page/`

Posts are page bundles, `YYYY-MM-DD-slug/index.md`, at `/:year/:month/:day/:slug/`. The date in the URL comes from `date:`, not from the folder name.

Post front matter: `title`, `date`, `slug`, `lede`, `tags`, and optionally `external` (adds a "Visit link" line), `hero` and `hero_alt` (a lead image under `/assets/images/`), and `toc`.

### Images

Keep a post's images in its bundle and use plain Markdown, `![alt text](image.webp)`; the render hook adds dimensions and lazy loading. Images shared between pages live in `static/assets/images/` and are referenced as `/assets/images/...`. `/uploads/` is a broken legacy path.

The repository is also an Obsidian vault, so uncommitted drafts in `content/` are normal. Leave them alone.

### Books in a post

`{{< books-year 2026 >}}` (or `{{< books-year year="2026" layout="list" >}}`) lists the books read that year from `content/books/`. Covers are `assets/images/books/<isbn>.jpg`.

## Design & Templates

The Windbreak design lives directly in the root `layouts/` and `assets/` directories (no `themes/` directory), configured in `hugo.yaml`.

- `assets/stylesheets/windbreak.css`: all the CSS, plain, with no build step beyond minifying. Classes are prefixed `sg-`.
- `assets/javascripts/ui.js`: theme switch and accent color picker.
- `assets/javascripts/hepp.js`: ⌘/Ctrl shortcuts, vim keys, footnotes, and image zoom.
- `assets/javascripts/fastsearch.js`: ⌘K / `/` search overlay reading `/index.json`.
- `layouts/partials/`: `head`, `header`, `footer`, `article` (posts), `list` (post lists), `toc`, and others.
- `layouts/`: page templates, feeds, search index, shortcodes, and the image render hook.

JavaScript libraries are committed as built, versioned files in `assets/javascripts/lib/`, not loaded from a CDN. Load one only on the pages that use it, as `layouts/page/tweets.html` does with Observable Plot.

Dark mode follows the system through `prefers-color-scheme`, and the toggle pins it with `data-theme` on `<html>`. Colors in `windbreak.css` are written once, as `light-dark(light, dark)`; `data-theme` only sets `color-scheme`. Script that needs a color should use `var(--token)`, since reading a token returns the `light-dark()` text.

Content also uses some class names from older themes that `windbreak.css` styles on purpose, such as `.masonry-grid` and `.ba-swatch`. Search `content/` before removing a style.

Posts carry microformats (`h-entry`, `p-name`, `e-content`) and a hidden Bridgy link for posting to Bluesky. Keep them when editing `article.html`.

## Feeds and search

- RSS at `/feed.xml` (`layouts/_default/rss.xml`) and JSON Feed at `/feed.json` (`layouts/_default/list.jsonfeed`): the 20 newest posts from `blog` and `microblog`.
- Posts also have a Markdown copy at `index.md` under their URL (`layouts/_default/single.markdown.md`).
- ⌘K search reads `/index.json` (`layouts/_default/index.json`) with `assets/javascripts/fastsearch.js`. It covers `blog`, `microblog`, `page`, and root pages.
