# JasonHeppler.org

This repository contains the source code for my personal site at 
[https://jasonheppler.org](https://jasonheppler.org). The site runs on 
[Hugo](https://gohugo.io).

## Table of contents

A post or course page can show a "Contents" box listing its headings.

Put it at the top of the page from front matter:

```yaml
toc: true                                  # open box, ## and ### headings
toc: { collapse: true, from: 2, to: 4 }    # any mix of the options below
```

Or place it anywhere in the text with the shortcode:

```
{{< toc >}}
{{< toc collapse="true" >}}
{{< toc from="3" to="4" >}}
```

| Option | Default | Effect |
|---|---|---|
| `collapse` | `false` | `true` shows a closed box; click "Contents" to open it |
| `from` | `2` | Highest heading level to list (`2` = `##`) |
| `to` | `3` | Lowest heading level to list (`4` = `####`) |

Use one or the other on a page, not both, or you'll get two boxes. The markup
lives in `layouts/partials/toc.html`; the shortcode and the theme's post and
course templates both call it.

## A year of books

`books-year` puts the books read in a year into a post, oldest first, from the
reading log in `content/books/`. Books still being read are left out.

```
{{< books-year 2026 >}}
{{< books-year year="2026" layout="list" >}}
```

`grid` (the default) shows covers; `list` shows full titles with the date
finished. A title links to its review when the book has one.

Bring the reading log up to date first, so books you've finished are included:

```bash
just sync-books            # shows what would change
just sync-books --write    # saves it
```

This needs a micro.blog app token (Account → App tokens) in `.env` at the root
of the repository, as `MB_READ_LOG=<token>`. A `401 Unauthorized` error means
micro.blog rejected the token. Git ignores `.env`, so a new worktree doesn't
have one; run the sync from the main checkout.

Covers are stored in `assets/images/books/`, named by ISBN. To fetch a year's
covers from Open Library and Apple Books:

```bash
just book-covers 2026
```

Look them over before committing, since some come from other editions. To use a
different cover, save it as `<isbn>.jpg`; the script skips books that have one.
Books without a cover get a plain one with the title on it.
