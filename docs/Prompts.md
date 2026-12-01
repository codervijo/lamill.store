# Prompt History — lamill.store

<!-- Append new prompts at the bottom, newest last. Format:

## YYYY-MM-DD [optional title]
> <prompt text or short summary>

The dated H2 (`## YYYY-MM-DD`) is what `portfolio project check` parses
to surface "last AI prompt" per project. Keep entries append-only.
-->

## 2026-11-07 — scaffolded via portfolio new bootstrap

> Created project skeleton. Stack chosen, scaffolding written, git initialized.

## 2026-11-20 — v1.G PDF backlinks + image-search alt wording

> Reviewed the GSC search surface (queries, pages, image search). Added v1.G
> to the PRD: every PDF gets a "lamill.store" footer, a clickable link back,
> and metadata. Applied image-search alt wording on all coloring images and
> documented the rule in AI_AGENTS.md. Marked v1.D, v1.G and v2.B done, v1.E
> partial; filled the overdue 2026-11-17 growth review.

## 2026-11-20 — v1.E Bible sub-hubs

> "do v1.E" — operator locked: WEB translation with "the LORD" for "Yahweh", 6 designs
> per sub-set, books of the Bible as one page per group, quick keyword check first.
> Built verses / preschool / characters / books-of-the-Bible hubs (24 pages, 28 PDFs);
> verse and book text typeset in code over imagemill art.

## 2026-11-26 — code session
- **Asked:** Whether GA4 or GSC data could show the operator's kids printing from lamill.store.
- **Changed:** Nothing.
- **Decided:** GSC can't show it because it only counts visits from Google search. GA4 has no API access from this session. The site's own v1.F print counter is the right source, but it couldn't be queried because the container has no Cloudflare tool or access.
- **Open:** The operator to check the counter at `/api/stats?key=<STATS_TOKEN>&days=28` or look at GA4 Realtime, then paste the stats page or a screenshot for Claude to read.

## 2026-11-30 — code session
- **Asked:** A short summary of the lamill.store print/download counter and how to access it, then live-site, Search Console and counter checks, then a look at the latest screenshot.
- **Changed:** Nothing.
- **Decided:** The live site checked out: pages return 200, `/api/stats` without a key returns 404, and a made-up page returns 404. The counter and Search Console couldn't be checked because the session had no `STATS_TOKEN`, no `../portfolio` folder and no `uv`. The container can't see screenshots either.
- **Open:** The operator needs to open the stats URL with the key or rerun the session with `portfolio` and `uv` available. They also need to copy the screenshot into the project as `shot.png` for review.

## 2026-11-30 — code session
- **Asked:** Read GSC screenshots for lamill.store, explain why most pages and PDFs weren't indexed, say whether PDFs lose image search or backlinks, then commit and push the imagemill CSV.
- **Changed:** nothing
- **Decided:** PDFs don't cost Google Images traffic, but they leak a little backlink credit. A canonical header can wait for the 2026-12-18 review. The "thin pages" diagnosis was wrong: the latest GSC shows 224 indexed and 5 not indexed. Leave the site alone for now.
- **Open:** Reviews on 2026-12-06/07 and 2026-12-18/19, a real-printer check (v1.H), and v4 (photo → coloring page) on hold. The imagemill CSV commit isn't done because the repo isn't in this container, so the operator must run it from a normal terminal.
