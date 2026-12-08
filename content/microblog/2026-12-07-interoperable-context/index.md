---
title: "Interoperable Context"
date: "2026-12-07T17:07:05-06:00"
slug: "interoperable-context"
tags: [tech-life]
external: "https://interoperable.md/"
---

Recently, a coalition of AI companies published an open letter calling for "[interoperable context](https://interoperable-context.org/letter)," meaning a standard way for your data to flow between generative AI assistants. Today, Steph Ango, CEO of [my favorite app](https://jasonheppler.org/2026/01/08/how-i-use-obsidian-redux/), [Obsidian](https://obsidian.md), published [a reply](https://interoperable.md/) arguing that interoperability starts with files you control. He writes: 

> Real interoperability already exists, and it needs no committee. It comes from open protocols and formats that you own. Plain text, Markdown, JSON, CSV, SQLite. Any app or agent can read a folder of files offline, without login or API key.
> 
> Don’t let cloud platforms redefine interoperability to mean integrations between silos. If you can’t open and move your work without asking a third party, it isn’t interoperable.

This is exactly right, and it's hard not to read OpenAI et al.'s call for "interoperable context" as nothing but a plea for more of your data on their servers. Setting aside that the letter is entirely composed around the use of AI tools---which I would argue is optional, despite what the industry insists---calling cloud-based tools that silo your data "interoperable" is a stretch. 

When I worked for Stanford University Libraries, an idea we often talked about was "durable data." All sorts of computing platforms, data visualization suites, software tools, even whole programming languages can change their terms of service underneath you and, at worst, go away entirely, leaving your research unmoored. Data in the right format---plain text, SQLite databases, JSON, CSV, and the like---means that moving your research to another platform becomes, maybe not always easy, but at least attainable. Have you ever tried to open a decades-old WordPerfect document? Does the map you made with Google Fusion Tables still work? When did you last use a Flash-based app?

It's also one of the reasons we've made such a big push around [RRCHNM](https://rrchnm.org) to shift our tech stack. Even before the security problems [recently with PHP](https://arstechnica.com/security/2026/10/php-maintainers-tell-web-devs-to-prepare-themselves-for-critical-security-patches/), we've been working hard to get a lot of legacy code off our servers while also consolidating our tech stack down to just a few things (Python/Django, Go/Hugo, and PostgreSQL) that match the expertise in the Center and are, frankly, better languages and tools. 

I like to think of this as our "boring" tech stack: it's not the latest JavaScript framework or experimental Rust platform, but mature, well-supported tools that, when they inevitably fade, the data they rely on and produce won't. I can't speak for my colleagues, but *boring* is the institutional version of what Ango is describing. A Hugo site is a folder of files. A Postgres database can be dumped to plain SQL or CSV and loaded almost anywhere else. Our work stays readable by the next tool, whether that's a successor to one of our ongoing projects, a researcher's set of scripts, or an AI agent. 
