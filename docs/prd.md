---
project: lamill.store
prd_version: 1
project_version: v2.F
status: in progress
owner: Vijo
last_updated: 2026-11-21
---

# lamill.store — PRD

## 1. Problem

LaMill sells and gives away things it makes, across several channels: free
printable kids' activities, an Etsy shop, and a physical goods store. Those
channels need one home that shoppers can find through search, that sends
them to the right storefront, and that brings them back.

## 2. Users

- **Primary:** shoppers of LaMill's storefronts.
- **First cohort (live now):** parents of children aged 5–9 looking for
  free, screen-free activities they can print at home.
- **Later cohorts:** Etsy shop and physical goods customers, once those
  storefronts open.
- **Audience size:** *unknown — not yet measured.*

## 3. Goals & non-goals

**Goals:**
- Be the hub for all of LaMill's ecommerce storefronts: Kids' Activities
  now, the Etsy shop and physical goods store as they open.
- Grow organic traffic with free kids' printables; measure downloads,
  repeat visits, and referrals before adding payments.
- Compare standard vs personalized activities, and use the results to
  decide what to sell.

**Non-goals:**
- Services for other businesses (agency / "work with LaMill" offers) —
  this site is LaMill's own storefronts only (operator 2026-11-09).
- Payments — deferred until downloads / repeat visits / referrals are
  measured.
- Etsy shops and physical goods store in v1 — shown as "coming soon" only.
- Everyday-theme activities in v1 — v1 is Bible-based only (everyday/seasonal coloring starts in v2, operator 2026-11-08).

## 4. Versions

Two-level versioning convention (canonical: `sites/portfolio/AI_AGENTS.md`):

- `vN` = major capability tier; SemVer-MAJOR semantics.
- `vN.X` = phase letter within a tier; internal slicing.

| Version | Theme | Acceptance |
|---|---|---|
| v0 | scaffold | local builds, CF wrangler.jsonc + public/_headers in place, repo initialized |
| v1 | storefront hub + free Bible-based Kids' Activities | homepage with Kids' Activities live and Etsy shop + physical goods store marked "coming soon"; free Bible-based coloring pages hub live (incl. Christmas set); deployed and indexed in GSC |
| v2 | everyday + seasonal coloring — urgent batch | up to 6 non-Bible coloring collections from the first-batch list, each validated against the live US top 10 (concrete gap recorded), 6–8 original B/W designs, per-page Letter PDFs + print-all PDF, linked from `/kids/`; Bible collections stay live and unchanged (operator 2026-11-08); second batch after v2.C: princesses, musical instruments, ballet, flowers (operator 2026-11-21) |
| v3 | seasonal sprint: winter subjects + Easter | one-subject winter hubs grown from pictures we already have, then Easter + Palm Sunday + Jesus pages, each live before its search peak (operator 2026-11-30, from treg volumes) |
| v4 | deepen all hubs | every hub grows to the depth that wins its subject: 25–40 designs grouped by level, hub text matching the top 10, from the 2026-11-30 competitor analysis (`docs/growth.md`); no display ads or other monetization until impressions and clicks are up (operator 2026-11-30); plus new hubs on weak page-1 terms: St. Patrick's Day, leprechaun, Easter bunny, Earth Day, axolotl (operator 2026-12-11) |
| v5 | photo → coloring page | parents turn their own photo into a printable coloring page, converted in the browser with no AI; the photo never leaves the device (operator 2026-11-08) |
| v6 | connect the dots + mazes | free printable connect-the-dots and maze hubs targeting the general (non-Bible) printable searches; Bible-themed vs everyday scope decided in v6.A (operator 2026-11-08) |
| v7 | Bible word searches | free printable Bible word search hub (moved from v1.E, operator 2026-11-08) |
| v8 | everyday + seasonal coloring — backlog | remaining collections from the brief (next, seasonal, expand lists), same bar as v2 (operator 2026-11-08) |
| v9 | audience + contact | "new this month" page, email signup, contact form (operator 2026-11-09) |

## 5. Phases

| Phase | Theme | Features | Status |
|---|---|---|---|
| **v0.A** | scaffolded | `portfolio new bootstrap` ran; standard files written; git initialized | ✅ |
| **v1.A** | planning / decisions lock | lock v1 scope, storefront list (download measurement → v1.F, operator 2026-11-07) | ✅ |
| **v1.B** | storefront hub | homepage: Kids' Activities live; Etsy shop + physical goods store marked "coming soon" | ✅ |
| **v1.C** | Bible coloring pages hub | `/kids/bible-coloring-pages/`: free printable Bible coloring pages grouped by Bible story (sub-sets → v1.E, operator 2026-11-07); each coloring page gets its own page at `/kids/bible-coloring-pages/<story>/` (large view, Download + Print, Bible passage, related pages); print UX: (1) print-ready output — `@page` CSS so each page prints as exactly one page, portrait, fitted to Letter/A4, safe margins, no browser headers/footers or site chrome; (2) one-tap Print button straight to the OS print dialog with the image already filling the page; (3) print-ready PDF download as fallback (more reliable than images, esp. on phones) — a web page cannot discover or configure network printers, so the OS print dialog (AirPrint / Mopria / Windows / ChromeOS driverless discovery) is the printer path; printables are portrait, full-resolution download (needs imagemill portrait-size + original-export support first — operator chose option B, 2026-11-07); deploy + GSC verify + sitemap submit. Targets: "bible coloring pages to print" 5,400*/KD 5, "free bible coloring page" 1,300/KD 3, "bible story coloring sheets" 1,000/KD 4, "bible coloring pages for preschoolers" 1,000/KD 4 | ✅ |
| **v1.D** | Christmas Bible coloring pages | nativity / Christmas-story coloring pages under the coloring hub; seasonal — must be live and indexed before mid-December. Target: "christmas bible coloring pages" 140/KD 8; landing page `/kids/bible-coloring-pages/christmas/` | ✅ |
| **v1.E** | Bible coloring sub-sets | four sub-hubs under `/kids/bible-coloring-pages/`, 6 designs each, every design its own detail page + Letter PDF, one print-all PDF per sub-hub (operator 2026-11-20): **verses** `/verses/` — John 3:16, Psalm 23:1, Galatians 5:22–23 (fruit of the Spirit), Ephesians 6:11 (armor of God), Joshua 1:9, Matthew 19:14; verse text typeset in code under the picture, World English Bible (public domain) with "the LORD" for "Yahweh" (operator 2026-11-20); **preschool** `/preschool/` — 6 extra-simple chunky pages for ages 2–5; **characters** `/characters/` — King David, Ruth & Naomi, Paul & Silas, Joseph's coat, Queen Esther, Abraham; **books of the Bible** `/books-of-the-bible/` — one page per book group (Law, History, Poetry, Prophets, Gospels & Acts, Letters & Revelation), book names typeset in code as colorable book spines; Targets (Google Ads US via DataForSEO, 2026-11-20): "bible verse coloring pages" 2,900, "preschool bible coloring pages" 1,000, "books of the bible printable" 1,000, "books of the bible coloring pages" 480, "david coloring page" 590, "joseph coat of many colors coloring page" 480, "esther coloring page" 390, "john 3:16 coloring page" 390, "psalm 23 coloring page" 390, "abraham coloring page" 320, "ruth and naomi coloring page" 210, "paul and silas coloring page" 90; 10 Jesus story pages shipped earlier (fab1308, 2026-11-09) | ✅ |
| **v1.F** | download measurement | server-side download + print counter (operator 2026-11-09): Cloudflare Pages Function `/api/event` pinged on print (button or Ctrl/Cmd+P via `beforeprint`) and share (v2.C); PDF and print-all downloads counted server-side by a `/printables/*` middleware, so on-site and direct PDF hits (Pinterest, shared files) both count without double-counting; stored in D1 by day × page × collection × action; no cookies, no personal data, no third-party analytics; reads v2.C `utm_source=share` for referral counts; simple totals view for the operator; rate-limited against bots | ✅ |
| **v1.G** | PDFs link back to the site | GSC 2026-11-20: a printable PDF was the best-ranking URL (`the-angel-visits-mary.pdf`, 28 impressions, pos 6.4), yet PDFs had an empty Title and no way back to the site (operator 2026-11-20). Every PDF (single + print-all) gets: printed footer "More free coloring pages at lamill.store" (typeable from paper); footer is a clickable link to the design's page (hub page for print-all sets) with `?utm_source=pdf&utm_medium=link` (shows in GA4); PDF Title / Subject / Author metadata set from the page title; picture shrinks slightly to make room, still one Letter page; titles and URLs generated from config (`src/data/printables.json`, test fails if stale) | ✅ |
| **v1.H** | printed pages carry the site line | operator 2026-11-20: the Print button (and Ctrl/Cmd+P) printed the page picture with no mark of the site, unlike the v1.G PDFs. Detail-page print layout adds "More free coloring pages at lamill.store" (9 pt) under the picture, visible only on paper; picture max height 9.9 → 9.6 in so picture + line still fit one Letter or A4 page; no image files changed (indexed Google Images URLs untouched); "download the picture" PNGs stay unmarked | ✅ |
| **v2.A** | planning / validation | refresh first-batch numbers via treg; review live US top 10 per candidate; record the gap we can beat (artwork, age/difficulty options, direct PDF, print-all pack) — low KD alone does not qualify; pick ≤ 6; URL pattern `/kids/<topic>-coloring-pages/` + `/<design>/` detail pages; sub-intents start inside parent (puppies → dogs, hearts → Valentine's, ice cream → food) unless the SERP shows a distinct intent; download tracking deferred to v1.F (operator 2026-11-08); result 2026-11-08: 5 picked (Christmas, winter, dogs + puppies, dragons, monster trucks), Thanksgiving first deferred (18 days to the holiday on an unindexed site), then added back to v2.B by operator 2026-11-08 to test fast ranking; evidence in `docs/growth.md` | ✅ |
| **v2.B** | first-batch collections | candidates (Ahrefs SV / KD, operator screenshots): Thanksgiving 27K/2, dog 22K/0 (+ puppy 8K/0), dragon 21K/0, winter 19K/3, cute Christmas 9.9K/6 (one general `/kids/christmas-coloring-pages/` covering cute/free/printable, cross-linked with the Bible Christmas set), monster truck 8K/0; per collection: 6–8 original B/W designs (imagemill, no franchise characters), large previews, Letter PDF per design + print-all PDF, unique title/description/alt, page + image sitemap, links from `/kids/` and related collections; per-page log of gap, target keyword, final URL | ✅ |
| **v2.C** | share button | Share button on every coloring detail page (Bible + theme), every hub and the Christmas Bible page; behavior by device (operator 2026-11-08): **phone** (coarse pointer + Web Share API) → native share sheet with page title + link; second action "Send the PDF" shares the printable file via `navigator.share({files})` when `navigator.canShare` allows it (hubs: the print-all PDF), PDF pre-fetched when the menu opens so the share keeps the tap's user activation; **desktop** → "Copy link" with a "Copied" confirmation (clipboard API, text-select fallback); shared links carry `?utm_source=share&utm_medium=<sheet|copy|pdf>` for v1.F referral counting (canonical unchanged); no third-party scripts, no share counts; button hidden in print; acceptance: verified on iPhone Safari, Android Chrome, desktop Chrome/Firefox/Safari | ✅ |
| **v2.D** | second-batch validation | operator 2026-11-21, after v2.C: same bar as v2.A for princesses, musical instruments, ballet, flowers — refresh US volume via treg, review live US top 10, record the gap we can beat (low volume or KD alone does not qualify), drop any that fail; princesses: original designs only (no franchise look-alikes), so check whether the top 10 is franchise-dominated before committing; instruments are one hub (`/kids/musical-instrument-coloring-pages/`) with guitar and violin pages inside it (operator 2026-11-21); flowers overlaps v8.D ("flower 6.6K/1") — v8.D left unchanged for now (operator 2026-11-21); evidence in `docs/growth.md`; result 2026-11-21: all four kept — princesses (long-tail focus, head term Disney-led), musical instruments, ballerina (strongest gap), flowers (named-flower focus); ballet hub URL → `/kids/ballerina-coloring-pages/` | ✅ |
| **v2.E** | second-batch collections | build the hubs v2.D keeps, same spec as v2.B: 6–8 original B/W designs each (imagemill), easy → detailed, Letter PDF per design + print-all PDF, unique title/description/alt via `designAlt()`, page + image sitemap, links from `/kids/` and related hubs; candidates: `/kids/princess-coloring-pages/`, `/kids/musical-instrument-coloring-pages/` (guitar + violin designs inside), `/kids/ballerina-coloring-pages/`, `/kids/flower-coloring-pages/` (URLs final, v2.D 2026-11-21) | ✅ |
| **v2.F** | unicorn coloring pages | operator 2026-11-21, after v2.E: quick search check (US volume + live top 10, gap recorded in `docs/growth.md`, same bar as v2.D), then `/kids/unicorn-coloring-pages/` with 6–8 original B/W unicorn designs (no franchise look-alikes), easy → detailed, PDFs + print-all, linked from `/kids/` and the princess hub (its "unicorn princess" page stays in the princess hub); search check 2026-11-21: "unicorn coloring pages" 49,500/mo (Google Ads US), long tail rainbow unicorn 1,900, cute 1,600, pegasus 880, unicorn cake 390, easy 390; top 10 = Crayola + big roundups (81–207 pages) → passes on long tail; 7 designs (head, baby, rainbow, cake, pegasus, forest, family) | ✅ |
| **v3.A** | planning / validation | done 2026-11-30, see `docs/growth.md`. Locked: winter hubs mitten, hot cocoa, polar bear, penguin (snowman deferred to next winter: crowded, December peak lands before indexing); Easter = religious angle only, two hubs; existing winter designs stay where they are and appear as cards linking to their current URLs (no moves, no redirects); 6 new designs per hub | ✅ |
| **v3.B** | winter subject hubs | `/kids/mitten-coloring-pages/` 880 (Dec–Jan 4.4K), `/kids/hot-cocoa-coloring-pages/` 1.6K (Dec 8.1K), `/kids/polar-bear-coloring-pages/` 1.9K (Jan 6.6K), `/kids/penguin-coloring-pages/` 9.9K (Jan 27.1K; long-tail: easy, cute); 6 new designs each plus the existing winter design; same spec as v2.B; live by mid-December | ✅ |
| **v3.C** | Easter + Jesus hubs | `/kids/bible-coloring-pages/easter/` (Palm Sunday 1.3K, Mar 12.1K → Easter morning; religious Easter is the gap in the 33.1K Easter top 10) and `/kids/jesus-coloring-pages/` (6.6K, Apr 9.9K; page 1 is mostly Pinterest pins); new designs plus links to the existing Jesus story pages; moved from v8.C; live by late January | ✅ |
| **v3.D** | deepen the seasonal hubs | competitor pages for these subjects carry 28–80 pictures and 400–2,000 words (ours: 7 and ~340). Mitten, hot cocoa, polar bear, penguin to 25–30 designs each, live by ~Dec 20 for the January peak; Easter to ~16 and Jesus to ~24 by late January; hub text expanded to match | ✅ |
| **v4.A** | planning / decisions lock | per hub: target design count from the live top 10 (median pictures on page 1), level split, text length; decide what happens to the one-picture design pages (keep, enrich, or noindex the thinnest); order batches by season deadline | planned |
| **v4.B** | deepen seasonal hubs | Thanksgiving, Christmas, winter: each deepened ≥ 6 weeks before its season | planned |
| **v4.C** | deepen everyday hubs | dog, dragon, monster truck, princess, music, ballerina, flower, unicorn | planned |
| **v4.D** | deepen Bible hubs | main Bible hub, Christmas story, verses, preschool, characters, books of the Bible | planned |
| **v4.E** | St. Patrick's Day + leprechaun hubs | operator 2026-12-11 (validation in `docs/growth.md`): `/kids/st-patricks-day-coloring-pages/` (14.8K, Mar 135K; 7 of 9 page-1 results are Pinterest pins) and `/kids/leprechaun-coloring-pages/` (4.4K, Mar 40.5K; Pinterest + iStock); ~27 pictures each, easy → detailed, PDFs + print-all, v3.D-length hub text; leprechaun designs also shown in the St. Patrick's hub as cards (no second page); live by 2027-02-03 | planned |
| **v4.F** | Easter bunny + Earth Day hubs | `/kids/easter-bunny-coloring-pages/` (6.6K, Mar 33.1K; 6 Pinterest pins + a bare PDF; live by 2027-02-14, Easter 2027-03-28; cross-linked with the Bible Easter hub) and `/kids/earth-day-coloring-pages/` (5.4K, Apr 60.5K; 6 Pinterest pins + 2 bare PDFs; live by 2027-03-11); ~27 pictures each | planned |
| **v4.G** | axolotl hub | `/kids/axolotl-coloring-pages/` (18.1K, May 22.2K, evergreen; page 1 is 6 Pinterest pins + a shop); ~27 pictures (cute, kawaii, realistic, easy) | planned |
| **v4.H** | arctic animals hub | operator 2026-12-11 (volumes in `docs/growth.md`, 2026-12-11): `/kids/arctic-animals-coloring-pages/` "arctic animals coloring pages" 880 (Jan 6.6K) with one page per searched animal: orca 1.9K, seal 1.3K, narwhal 1.0K, arctic fox 590, walrus 480, igloo 390 (Jan 1.6K), beluga 260, puffin 260, snowy owl 210 (Jan 720); polar bear and penguin designs shown as cards from their hubs; ~27 pictures; live by early January; check page 1 for each animal term before building | planned |
| **v4.I** | dog breed pages | one page per breed people search, inside or beside the dog hub (decide in build): dachshund 1.9K, golden retriever 1.6K, German shepherd 1.6K, husky 1.3K, corgi 1.3K, pug 1.3K, labrador 880, chihuahua 880, poodle 590, beagle 390 (≈ 11.7K/mo, evergreen); 2–3 designs per breed (easy, cute, realistic); check page 1 first | planned |
| **v4.J** | Bible story pages | missing stories with search volume: Adam and Eve 880, tower of Babel 390, Pentecost 390 (May 2.9K), Samson 320, ten commandments 260, prodigal son 260, Lazarus 170, Elijah 170, Gideon 170; same format as the v1 story pages | planned |
| **v4.K** | rename pages to searched names | keep URLs; change the page title to the name people search where the picture already shows it: Daniel in the Lions' Den (720), Jonah and the Whale (1,000), Baptism of Jesus (390), Fishers of Men (210), Doubting Thomas (110); PDF titles follow | ✅ |
| **v5.A** | planning / decisions lock | URL and page (likely `/kids/photo-coloring-page/`, linked from the `/kids/` "Put your child in the story" teaser); conversion method in the browser (canvas edge detection + threshold, line-weight and detail sliders); target keywords (not yet researched — check "photo to coloring page" family before building); privacy copy ("your photo stays on your device"); what counts as done for quality (pets, toys, faces) | planned |
| **v5.B** | in-browser converter | pick or take a photo → preview as black-and-white line art → adjust detail → Print (one Letter page, same print CSS as coloring pages) or download PDF generated in the browser; no upload, no account, no server cost; works on phone and desktop | planned |
| **v5.C** | name-on-page personalization | parent types a child's name; the server (Worker) adds it to a chosen coloring page and returns a one-page Letter PDF; no AI, no stored names, no account; AI photo conversion stays out of scope unless added later (operator 2026-11-09) | planned |
| **v6.A** | planning / decisions lock | decide theme scope (Bible-themed puzzles aimed at general searches, or everyday themes — v1 non-goal), puzzle generation method, URL structure | planned |
| **v6.B** | connect the dots hub | `/kids/connect-the-dots/`: free printable dot-to-dot pages, Christmas set. Targets: "dot to dot worksheets" / "dot to dot to print" / "dot-to-dot printables" 9,900*/KD 14–18, "connect the dots print" 9,900/KD 28, "connect the dots coloring pages" 1,300/KD 31, "christmas connect the dots" 590/KD 13; Bible-specific ("bible dot to dot" 70/KD 8) too small to target alone | planned |
| **v6.C** | printable mazes hub | `/kids/mazes/`: free printable mazes, kindergarten and difficult sets; includes the Bible mazes page `/kids/bible-mazes/` (moved from v1.F, operator 2026-11-08: "maze bible" 390/KD 6, "bible maze" 140/KD 6, "bible mazes" 110/KD 5). Targets: "printable mazes" 6,600/KD 18, "free printable mazes for kindergarten" 2,400/KD 27, "maze printable kindergarten" 1,900/KD 24, "difficult printable maze" 880/KD 11–13 | planned |
| **v7.A** | planning / decisions lock | word search scope, puzzle generation method (grid generator in code vs. images) | planned |
| **v7.B** | Bible word search hub | `/kids/bible-word-search/`: free printable Bible word searches; kids' and books-of-the-Bible sets. Targets: "word search bible puzzles" 5,400*/KD 1–18 (cluster scores conflict), "bible word search puzzle free" 880/KD 9, "bible books word search" 720/KD 4, "children's bible word search puzzles" 260/KD 8 (moved from v1.E, operator 2026-11-08) | planned |
| **v8.A** | planning / validation | same validation bar as v2.A for each backlog collection; decide order by season deadline | planned |
| **v8.B** | next batch | mermaid 18K/0, horse 11K/1, car 10K/1, happy birthday 9.9K/0, butterfly 8.3K/1, shark 7.2K/2, fairy 7.1K/0, cow 7K/0, turtle 6.8K/0 — `/kids/<topic>-coloring-pages/` | planned |
| **v8.C** | seasonal batch | (St. Patrick's Day moved to v4.E, 2026-12-11) Valentine's Day 18K/1 (+ hearts inside unless split), spring 20K/3, summer 21K/4, pumpkin 12K/1, cute Halloween 8K/3 — each live ≥ 6 weeks before its season | planned |
| **v8.D** | expand batch | mandala 20K/2, coloring pages for girls 19K/5, for teens 12K/4, kawaii 11K/2, heart 10K/0, cozy 8.3K/0, food 7.6K/0 (+ ice cream 7.5K/0 inside unless split), flower 6.6K/1 | planned |
| **v9.A** | planning / decisions lock | email provider; privacy policy (addresses only from adults, unsubscribe, no sharing); spam protection (Cloudflare Turnstile); release cadence for new pages | planned |
| **v9.B** | "new this month" page | `/kids/new/`: newest coloring pages across all collections, newest first, driven by a date on each page in the config; linked from `/kids/` and the homepage; the page the email links to | planned |
| **v9.C** | email signup | parents sign up for new-pages emails; form on `/kids/`, hubs and `/kids/new/`; Worker endpoint stores or forwards the address; double opt-in; never required for any download | planned |
| **v9.D** | contact form | `/contact/` form → Worker → email to operator; Turnstile spam check; linked from the footer | planned |

Keyword figures: Serpstat via treg, Google US, pulled 2026-11-07; US monthly
search volume / Serpstat difficulty (0–100). Single source, not cross-checked.
v3 figures: DataForSEO Google Ads US volume via treg, 2026-11-30 (avg monthly; peak month in brackets). v2/v8 figures: Ahrefs (operator screenshots, 2026-11-08), to be refreshed in v2.A/v8.A. v6 figures pulled 2026-11-08, Serpstat; Serpstat KD-1 rows flagged as misspellings were dropped.
\* Serpstat assigns one volume to a cluster of near-identical phrasings —
one page target per cluster, volumes not additive.

## 6. Open questions

- *(append-only log; mark answered with date but never delete)*
- Where do Etsy shop profiles, the physical goods catalog, and short case
  studies go — later v1 phases or v2? (AI_AGENTS.md lists them; "as results
  come in" for case studies.)
  - *Partly answered 2026-11-07:* Etsy shop and physical store are
    "coming soon" placeholders in v1; v1 starts with Kids' Activities,
    Bible-based only. Tier/phase for their full build still open.
  - *Partly answered 2026-11-09:* case studies dropped — they were for
    selling services to other businesses, which this site does not do.
- Which phase adds everyday-theme activities?
  - *Answered 2026-11-08:* v2 (urgent batch) and v8 (backlog).
- How are downloads, repeat visits, and referrals measured (GA, GSC,
  something else)?
  - *Deferred 2026-11-07:* moved to v1.F; method still open.
- What are the Etsy shop names/URLs and the physical goods store URL?
- What does "personalized activities" mean concretely, and which phase
  ships it?
  - *Partly answered 2026-11-08:* first form is photo → coloring page in the
    browser (v5). Name/picture-in-story pages still open.
