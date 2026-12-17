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
