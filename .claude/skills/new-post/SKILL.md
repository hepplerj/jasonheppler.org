---
name: new-post
description: Take a blog or microblog post from a draft to a pull request, covering front matter, images, alt text, tags, a build check, and the PR. Use when Jason asks to publish, finish, prepare, review, or tag a post, or to turn an Obsidian note into one.
---

# New post

- **The words are Jason's.** Fix only plain typos, and list each fix in the pull request. Don't reword, cut, or add prose. Report anything larger instead of changing it.
- **Every post ends as a pull request.** Merging it publishes the post.
- **Work straight through.** Stop only for a question that changes the result, and ask everything at once.

If asked for one step only (such as tagging), do just that step.

## 1. Find the draft

- **In this repository:** an untracked or `draft: true` bundle in `content/blog/` (essays) or `content/microblog/` (short posts and links). `git status --short content` shows new ones.
- **In the Central vault:** `~/Central/80. Writing/80.51 Blog` and `80.52 Microblog`. Notes marked `status: published` are already posts. Treat the vault as read-only.
- **In the prompt:** use the text exactly as given.

If more than one draft fits, ask. Read the whole draft. If it is plainly unfinished (an outline, TODOs, a sentence that stops midway), say what is missing and ask before going on.

## 2. Issue and worktree

Follow the working rules: find or open an issue, then make a worktree on a branch named `post-<short-slug>-<issue>`.

Copy the draft into the worktree. Leave the original where it is, and tell Jason at the end: an untracked copy in the main checkout blocks the pull after the merge, so it has to be removed first. Remove it only when he says so.

## 3. Bundle and front matter

The bundle is `content/<section>/YYYY-MM-DD-<slug>/index.md`, with its images beside it.

```yaml
---
title: "Title in Title Case"
date: "2026-12-22T08:01:08-06:00"
slug: "short-slug"
lede: "One line."
tags: [digital-history, programming]
---
```

- `date`: keep the draft's date if it has a time. Otherwise use now, with the offset: `date +%Y-%m-%dT%H:%M:%S%z | sed 's/\(..\)$/:\1/'`. The URL comes from this date, not the folder name. Production skips a post dated in the future, and it stays hidden until a later build, so point out any future date.
- `slug`: always set it. Without one, Hugo builds the URL from the title.
- `lede`: Jason's words. If it is empty on an essay, ask for one. Don't write it.
- `external`: only for a post about one link. It adds a "Visit link" line.
- `draft`: remove it.
- Remove vault-only fields such as `status` and `url`.

## 4. Body

- Turn `[[wikilinks]]` into ordinary links if they point to something public; otherwise into plain text.
- Turn `![[image.png]]` into `![alt text](image.png)`, and copy the image into the bundle under a short, descriptive, hyphenated name.
- Link to other posts by path: `/2026/12/07/interoperable-context/`.
- Convert large PNG or JPEG images to WebP if `cwebp` is installed (`cwebp -q 82 in.png -o out.webp`).
- Every image needs alt text. Look at the image and describe what it shows in one plain sentence. List the alt text you wrote in the pull request so Jason can correct it.
- Check that external links load. Report dead ones; don't replace them.

## 5. Tags

Use one to four existing tags. List them with their counts:

```bash
python3 .claude/skills/new-post/tags.py
```

If nothing fits, suggest a new tag in the pull request instead of adding it.

## 6. Check the build

Build as production does, and confirm that the page exists:

```bash
out=$(mktemp -d) && hugo --quiet --minify -d "$out" && ls "$out"/YYYY/MM/DD/<slug>/index.html
```

A missing page usually means `draft: true` or a future date. For a future date, build again with `--buildFuture`. Then look at the page in the local server if there are images.

## 7. Pull request

Commit only the bundle. The title is `Post: <title>`. The body gives:

- the section, URL, and tags
- each typo fixed, before and after
- alt text written
- dead links, questions, or a future date
- `Closes #<issue>`
