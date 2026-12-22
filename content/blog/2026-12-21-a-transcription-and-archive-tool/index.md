---
title: "Building Carrel, a Local Workbench for Archival Research"
date: "2026-12-21T08:11:08-06:00"
slug: "building-carrel"
lede: "Bespoke research tools are now cheap to build."
tags: [artificial-intelligence, digital-history, programming, obsidian, plain-text]
---

Over the past couple of months I've been building a small web app I've called Carrel (like a study carrel), which is designed to hold the primary sources I'm working with in my book project. I've used various tools over the years for managing the mass of images, PDFs, and other documents that come my way in book projects, with DEVONthink and Tropy the most successful ones. Tropy especially is fantastic for dumping in photographs after an archival trip, getting everything cataloged and ready for reading. But Tropy's notetaking system, where notes are tied to a source, as well as the friction I created between Tropy and Obsidian, left me wanting a bit more. 

I toyed around with a Tropy plugin to solve this---[it's available here, but not under active development at the moment](https://github.com/hepplerj/tropymd). But still the friction of work in Tropy being in sync with Obsidian, which is where I do all my note-taking, left me with too much overhead to manage. So instead, I wondered about creating something built around the way I want to work. 

Carrel is my small, single-user, local-first web workbench that bridges this friction. It started as a way to transcribe my sources: after I import documents, I can send them to Claude or Gemini and get back a transcribed document. Ideally Carrel will eventually support local models, which would be better for privacy and be more accessible.

![Carrel's library in list view, with items grouped by year and columns for creator, collection, type, pages, and date](carrel-source-list.webp)

![A 1940 letter in Carrel, with the photographed page on the left and its transcription on the right](carrel-item-transcription.webp)

Carrel works with a single project and is local-first, running on a `localhost` server backed by SQLite and built upon Flask. Things are intentionally minimal and offline-friendly (minus the agents). Carrel works by reading my directory of photographs and PDFs, which I keep in iCloud and structure the way I found them in the archives (that is, a single document is in a folder named after the archival folder it came from, nested in the box, nested in the collection, nested in the archive). This file system structure is a long holdover of mine from graduate school and it's always been nice to have a re-creation of a source's provenance right from my folders. Carrel never moves or does anything with these files except read them. 

![Carrel's library in grid view, showing thumbnails of photographed letters, clippings, and magazine covers](carrel-source-grid.webp)

Since all of these sources live in a database of my design, they can do all sorts of things DEVONthink and Tropy couldn't. A key one is that it's easy to back up. As I mentioned [recently](/2026/12/07/interoperable-context/), I like using single-file databases when I can, if only for the ease of portability and durability of the information I'm building. I've added something like version control in the system: any edits I make in tags, notes, transcription, and so forth for an item are saved automatically and appended to a history. Finally, the database is regularly backed up: my local database gets cloned and time-stamped to iCloud, so if something catastrophic were to happen to the data I can recover (I've had data loss from other tools, so I'm trying to avoid that). It's also very easy to query (more on that below).

The LLM-driven transcriptions all receive the same set of instructions: one for transcribing the document, and one for extracting metadata from the transcription (really, the agent is just doing NLP for the most part). As part of this workflow I also track all sorts of metadata about the agent itself, including token counts, costs, and pipeline versions. Every transcription has a `Review` mode, where I'll compare the transcription with the document (yes, I'm still reading everything---that's not the LLM's job). Finally, once I've reviewed the transcriptions and the metadata, I can export the documents to Obsidian structured with the YAML frontmatter I use for [my primary sources in Obsidian](/2026/01/08/how-i-use-obsidian-redux/). Once an item lands in Obsidian, the vault takes ownership of a source: any edit I make in Carrel to an item becomes a conflict with the vault version and will not overwrite it. I guard this because Obsidian is where I'm really doing all the work: note-taking, synthesizing, writing, and so forth, and Carrel's job is not that.

![Carrel's transcription dashboard, showing the status of 4,834 items and a table of pages, tokens, and cost for each model](carrel-transcription-dashboard.webp)

There are some other nice features I've built into this as well. 

1. I have a zero-cost first-pass transcription run by Apple Vision (`ocr.swift`) that runs in the background on newly imported items, which makes them searchable immediately without sending an item to an LLM. 
2. The importer works either by importing items from a Tropy export, or (more usually) by watching a subfolder for new items that arrive in Carrel's Inbox. From there I can group pages, rotate images, triage metadata, and import in place (with duplicate detection avoiding things I might already have in Carrel).
3. By design this is a multi-model page-by-page pipeline for transcriptions. I pick a model per run from the Transcription menu: Gemini Flash, Claude Haiku, Sonnet, or Opus. All of them share the same prompt for the transcription conventions I want (including handling things that are handwritten in margins or unclear words). 
4. After transcription, the model extracts a title, date, creator/author/recipient, document type, a brief summary, and named entities. 

Finally, I have some exploratory analysis and discovery built into Carrel. First, Carrel's database by design keeps track of Entities---people, organizations, places, and themes. There is duplicate detection built in, so I can merge metadata if there's drift or if LLMs are writing entities differently (e.g., a name with or without an abbreviated middle name, or "Reagan" and "Ronald Reagan" needing to be one person). The exploratory analysis falls into five main areas: 

1. Networks: These show me correspondence networks (who writes to whom), but also give me a co-mention network (people mentioned together in sources) and a co-organization network (people and organizations tagged together in the sources). 

   {{< gallery caption="Three networks: correspondence, people mentioned together, and people mentioned with organizations." >}}
   ![Network graph of who wrote to whom](carrel-correspondence-network.webp)
   ![Network graph of people mentioned together, with Orrin Hatch selected](carrel-people-network.webp)
   ![Network graph of people mentioned with organizations, with the Bureau of Land Management selected](carrel-people-organizations-network.webp)
   {{< /gallery >}}

2. Language over time: My terms over time chart lets me search for keywords and see their trends over time. I can also click a point on this graph to get a keyword-in-context view to see how these words are being used in the sources. 

   ![Line chart comparing how often grazing and recreation appear in transcribed documents over time](carrel-terms-over-time.webp)

3. Geography: Places are geocoded and rendered as a map, allowing me to filter either by precise place or by state. 

   ![Map of the United States with dots for places named in the sources, densest in North Dakota](carrel-places-map.webp)

4. Topic modeling: Following Jo Guldi and Benjamin Williams's [nested approach](https://crdh.rrchnm.org/essays/v01-01-synthesis-and-large-scale-textual-corpora/) for separate LDA models at 4, 12, and 40 topics per run, I can see a topic's share across five-year bins alongside its top passages.

   ![Heatmap of topics from the 12-topic model across five-year bins](carrel-topic-model.webp)

5. Semantic discovery: A local, free sentence-transformer embedding (via Simon Willison's `llm` [library](https://github.com/simonw/llm)) reads over my transcriptions to surface potentially related sources. I can access these related sources either in Carrel or from the command line. 

This is brand new, but I can also talk with my archive. Inspired by Bill Turkel's recent ["Talking with the Archive"](https://williamjturkel.net/autonomous-history-hacks/posts/20261218-talking-with-the-archive-part-1.html) posts, I recently added a read-only MCP server (a standard way for agents to use outside tools) that is agent agnostic. AI agents can research the archive through eleven tools I've defined:

- *Getting oriented*: `overview` describes the shape of the archive: its size, years, collections, and how much I've reviewed.
- *Finding sources*: `search` looks for words, `similar` looks for passages close in meaning, and `see_also` finds what my own notes in Obsidian place near a source.
- *Reading*: `read` opens a source in full, with its transcription, metadata, and my notes. `analysis_notes` does the same for my analysis notes in Obsidian.
- *Tracing people and language*: `entity` pulls up the sources connected to a person, place, organization, or theme; `named` lists who and what comes up most across a topic; `together` finds sources that name two or more people, places, or organizations; and `keyword_in_context` shows how a phrase is used over time.
- *Checking*: `verify` tests whether a quote appears word-for-word in a transcription and returns the page number and a link to it.

I also wrote a `/historical-query` workflow, a shared Markdown instruction file (available to Claude Code and other MCP clients) that walks an agent through a sequence: *orient → gather → read before quoting → verify every quote → cite page & review status → report gaps*. For example, with this in place, I can ask questions like "build me a chronology of debates over the Garrison Diversion" or "show me the key players in North Dakota's conservation legislation" and get a sourced result back. 

Here's an example. I asked for a short chronology of the Garrison Diversion debates in North Dakota. Claude matched 527 sources, read thirteen, and gave me six dated entries from 1976 to 1988, each with a verified quote and a link to the page. It also told me where the current sourcing is weak, telling me it found no direct account of the 1965 authorization debate or much information on Canada's objections.

![A chronology of the Garrison Diversion debates in Claude Code, with a verified quote and page link for each entry](carrel-historical-query.webp)

---

So what does all this mean for me, the historian? The LLMs aren't the historians; in fact, they're quite bad at it. They [can't understand or know meaning behind my questions or the things in my research archive](https://jasonheppler.org/2025/12/22/generative-ai-and-the-work-of-history/) (nor do they have access to everything---since I write about people who are sometimes still alive, I'm very careful about their privacy and won't give everything over to the transcription tools). The transcriptions are quite useful, as are the exploratory analysis tools. But the real work of deciphering, reviewing, and interpreting---that's all on me still, as it should be. 

The other takeaway is that these bespoke tools are cheap to build and evolve with you, the researcher. Sometimes that's risky---it's gotten *so* easy that scope creep can be a real challenge (I've had to stop myself a few times from implementing "this would be cool" ideas until I really thought through it). But I really do enjoy the work in my workbench, of my initial pass through sources in Carrel before the heavier work of notes and writing start happening in Obsidian. 

If anyone would like to give it a look and maybe a whirl, [I've open sourced Carrel](https://github.com/hepplerj/carrel-app)---although I'll mention that this is structured pretty tightly to my work and my filesystem so you may need an agent of your own to double check the setup.
