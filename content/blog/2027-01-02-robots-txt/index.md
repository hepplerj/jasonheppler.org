---
title: robots.txt
date: 2027-01-03
slug: robots-txt
draft: true
lede: "When machine manners break, who are we building the web for?"
tags:
  - history
  - indie-web
---
In February 1994, Martijn Koster was frustrated by a rude guest. The guest wasn't a person, exactly, but it was working with the frantic persistence of an auctioneer calling out prices. The guest was a "crawler," an automated program written to hop from link to link, downloading pages as quickly as it could. The crawler squeezed the bandwidth from his server, causing an accidental denial-of-service attack. Koster, working at the British firm Nexor, ran a web directory called ALIWEB (Archie-Like Indexing for the Web, among the Internet's first search engines) and turned to a simple solution. He opened a plain text file, typed a few lines, and named it `RobotsNotWanted.txt`. It had no legal force, no real enforcement power at all. It was akin to the signage one finds in public spaces to "please keep off the grass." But the idea quickly took hold, and `robots.txt` became the way to provide rules to crawlers. For thirty years, a key architecture of the Internet depended on machine manners.

In September 2022, the Internet Engineering Task Force wrote up real rules. [Request for Comments 9309](https://www.rfc-editor.org/info/rfc9309/), or the Robots Exclusion Protocol, codified this polite improvisation. This modest document, co-authored by engineers at Google and Koster himself, regulates *how*, not *whether*, a crawler interprets a `robots.txt` file. A crawler can still choose not to read it; compliance remains entirely voluntary. Nor is RFC 9309 meant to be a security measure. But what the document *did* provide is clarification among ambiguities of the web that have been around since the 1990s. `robots.txt` now had a specification and sets of guidelines that websites could lean on.

That November, ChatGPT arrived. 

For three decades most web crawlers rested on a simple quid pro quo. Search engines scraped text, yes, but they also paid for that privilege in traffic. The machine might take sentences and links, but the machine, usually, gave you back an audience of readers. If you didn't care for a crawler to index content on your site, you had a way to control their access. For much of the web, this was a good bargain: bloggers, newspapers, libraries, museums, commerce, forums, and many more found this relationship worthwhile. 

The new crawlers don't deal in reciprocal traffic. Rather, weights, vectors, and probabilities matter more. A large language model did not want to direct a curious reader to a website; it wanted the website in whole, digesting its text and answering a query in a smooth, anthropomorphized voice inside its own user interface. This broke the old system. The web scrambled: publishers, bloggers, museums, archives, and other webmasters rushed to update `robots.txt` with new rules for unwelcome readers: _User-agent: GPTBot. Disallow: / User-agent: ClaudeBot. Disallow: / User-agent: CCBot. Disallow: /_. This file, once a relatively simple set of rules, swelled into a [ledger of aliases](https://robotstxt.com/ai).

Talk to any systems administrator today and you'll find that this list only works for guests who announce their names and are willing to comply. [Many don't](https://newsletter.dancohen.org/archive/when-fair-use-is-also-unfair/). Across the web, server logs are filled with visitors pretending to be ordinary browsers while harvesting millions of pages an hour. The massive influx of traffic frequently takes sites down. New companies emerged to meet a new traffic demand, promising to build moats around digital castles. Koster's solution broke: notarized in 2022 but ignored by 2023. 

---

Before text was scraped, it was sheared. From the 1790s onward American printers mailed whole newspapers to one another free of postage under the Post Office Act of 1792. When the papers arrived, editors clipped, re-headed, and reprinted what they found (a Louisiana editor in 1856 called the scissors his "principal assistant").[^3] Credit was a courtesy, but often dropped off as news went the rounds. This, notably, was not theft: every printer was both a source and a borrower of materials, each paper sent out answered by another coming in, while the federal government subsidized the freight.

[^3]: Ryan Cordell, "Reprinting, Circulation, and the Network Author in Antebellum Newspapers," *American Literary History* Volume 27, Issue 3 (Fall 2015): 417–445, <https://doi.org/10.1093/alh/ajv028>.

The telegraph service did not so much end this economy as change its time value and cost structure. News that once moved at the speed of freight---boat, pony, rail---now moved at the speed of wires, which charged by the word. The economics around news and the telegraph led publishers to pool their expenses in cooperatives, the Associated Press among the earliest in 1846 as a composite Mexican-American War express (in part giving us the "wire service" we still talk about today in relation to the AP or Reuters). This system was disrupted when William Randolph Hearst's International News Service began reading news off public bulletin boards: barred from the Allied cables during the First World War, the Hearst papers lifted dispatches and early editions in the East and wired them to papers in the West. The Hearst papers were copying publicly posted text faster than the old norms assumed. The Associated Press sued and in 1918 the Supreme Court sided with them, granting the AP a right in fresh news. (This closed club came with a risk: later, the Court would find the AP's bylaws a violation of antitrust laws.) 

Because the Hearst papers were copying news already posted in public, the 1918 Court had to answer a question: once you publish something, can you restrict what others do with it? The justices split three ways. Writing for the majority, Justice Mahlon Pitney [argued](https://www.law.cornell.edu/supremecourt/text/248/215) that an AP newspaper was "a publication for limited purposes"---that is, open to readers but not to a rival looking to resell it. Justice Oliver Wendell Holmes [rejected](https://www.law.cornell.edu/supremecourt/text/248/215) any property right at all, saying the only wrong was passing off another's reporting as your own ("a suitable acknowledgment of the source" was remedy enough). Justice Louis Brandeis dissented, [suggesting](https://www.law.cornell.edu/supremecourt/text/248/215) that once a work was published to the world "even express words of restriction upon use are inoperative." Knowledge, he wrote, becomes "free as the air to common use."

`robots.txt` lived in a similar space, providing a restriction that worked only so long as publishers and crawlers still needed each other. 

---

The advent of LLMs isn't the first time the incentives of the web shifted under new technologies. Google and PageRank changed the relationship. Crawlers didn't simply scrape for content to index the web, but now graded it. This warped writing online. Recipe blogs began including 1,500-word essays just to hit the right SEO keywords and improve their rank on Google. SEO pushed web pages to be built for crawlers first and humans second. Yet, presumably, behind every crawl was a reader who could land on your site. 

But LLMs take text[^2] to respond to a query inside their own interfaces---no reader is sent back to the source by default.[^1] The web governance broke when `robots.txt` was ignored, and the reading broke when people stopped needing to come to a website. The reciprocity no longer exists.

Which leaves me with a thought I keep coming to: After we've reoriented the web towards the LLMs, what remains? 

I realized recently that my audience changed. Until 2022, digital history projects I collaborated on really had two audiences: ourselves as the researchers (building a data API for us to consume into a data visualization, for example), and researchers and the public external to a research team (who may be interested in reading about our work, or interested in using data for their own research). But there's a third audience now: LLMs. We've even made efforts to make certain sites work well for LLMs, building in new machine-readable database schemas, machine-specific documentation on our data APIs, and adding the new `llms.txt` spec. 

It's a certain kind of irony, going from `robots.txt` to keep the machines off the grass to inviting the machines in with `llms.txt`. Over these thirty years we asked for manners from the machines, only to now replant the whole garden around them. The web traffic tells a story already: the bulk of our visitors to scholarly projects are robots. They're here to tokenize, vectorize, and summarize our content and deliver it to readers that may never enter our site, may never even know the site exists. After all, if we can count on an LLM to accurately summarize, count, or visualize, why bother with things like web design? Why not just return HTML or Markdown or structured API data, made efficient for machines to read and return to a user?

Design, curation, and layout are still part of the scholarly apparatus of digital history. Robot traffic might be the majority, but human readers still come for everything else: our data visualizations, our interpretive essays, our sources, the whole work of research and argument that remains. To leave that behind is to make the open web a backend for someone else's interface, someone else's summarizing and interpretation. 

And yet, I come back to an uncomfortable thought: what if making our sites legible to agents is *also* a way of being here for our readers? At RRCHNM we want to democratize the past, and free, open access to our work has always been at the core of what we do. People are already sending LLMs out to look for history. If archives and digital history lock their doors, those systems won't stop answering historical questions---they'll just answer with worse sources. Perhaps we *have* to do both: building carefully for the people, while giving machines clear schemas. Not to hew too close to *Tron*, but I'm here for the humans---even if, for now, that means also talking to their robots.

[^1]: Yes, LLMs will provide "sources" for their results. But that's not the same thing as appearing on the first couple of pages on Google.

[^2]: I'm speaking specifically to web text, but we know that the large LLMs are built on stolen content in a variety of mediums.

