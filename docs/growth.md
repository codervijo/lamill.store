# Growth Log — lamill.store

> **What this file is for:** an honest, append-only log of growth experiments
> on this site — what was tried, what was measured, what happened. The data
> source is GSC; this file narrates *why*. Future-you (or future-Claude)
> reads this when deciding what to try next, both on this site and on
> related sister sites.

## How to use this (workflow — re-read this when you forget)

**Add an entry whenever you do something growth-relevant.** That includes:
shipping new content, structural SEO changes (sitemap, schema, redirects,
internal linking), tech changes that affect crawl/indexing, marketing
pushes, backlink campaigns. *Not* every code commit — just things you'd
want to point at when GSC numbers move (or fail to).

**Each entry is a hypothesis you can be wrong about.** Commit to a
measurable KPI and an observation window before acting — otherwise "did
this work?" is just a feeling.

### Lifecycle of one entry

1. **Day of action** — append a new dated H2 with `Status: active`, the
   hypothesis, the KPI you'll watch, current baseline numbers, what you
   did, and the date to review (default: today + 28 days, matching GSC's
   reporting window).
2. **Review day** — pull current GSC numbers, compute delta vs baseline.
   Fill in **Result** and **Learning**. Set **Status** to `shipped` (worked,
   keep going), `failed` (didn't pay off, abandon), or extend the review
   another window if results are ambiguous.
3. **Never rewrite older entries.** Wrong hypotheses are the most valuable
   data — they tell you what NOT to repeat on the next site. Append, don't
   edit.

### Where to get the numbers

```bash
cd ~/work/projects/sites/portfolio && make run ARGS="gsc sync"
```

Then read the row for `lamill.store`. Or pull from
https://search.google.com/search-console directly.

### Format

```
## YYYY-MM-DD — <one-line hypothesis or action>
- **Status:** active | testing | shipped | failed | abandoned
- **Hypothesis:** <what you're betting will work — only on initial / new-bet entries>
- **KPI:** <what GSC metric / query / page>
- **Baseline:** <numbers at start>
- **Action:** <what was done; 1-2 lines>
- **Result:** <numbers after window; "TBD — review YYYY-MM-DD" until then>
- **Learning:** <why it worked / didn't; what to try next; "TBD" until reviewed>
```

---

## 2026-11-07 — Free printables can attract parents through search and sharing.
- **Status:** reviewed 2026-12-11 · Ongoing tracking moved to the per-phase entries below.
- **Hypothesis:** Free printables can attract parents through search and sharing. Compare standard and personalized activities, then turn the results into a case study that shows ecommerce prospects how LaMill tests customer acquisition.
- **KPI:** any GSC traffic — clicks, impressions, indexed-page count
- **Baseline:** 0 clicks / 0 impressions (just deployed)
- **Action:** project scaffolded via `portfolio new bootstrap`; first deploy pending. After deploy: verify in GSC as `sc-domain:lamill.store` and submit the sitemap.
- **Result:** GSC 2026-11-08 → 12-10 (incl. fresh data): web 354 impressions, 5 clicks, avg position 33.5; image 129 impressions, 0 clicks, avg position 65.2. Sitemap 285 URLs, read 2026-12-09, 0 errors.
- **Learning:** Search alone brings parents in, but slowly: the first month gave impressions mostly on Bible pages and only a handful of clicks. Sharing can't be judged from GSC; it needs the v1.F counter (`utm_source=share`), which wasn't read in this review.

## 2026-11-08 — v2.B: five everyday/seasonal coloring hubs

**Status:** reviewed 2026-12-11 · **Next look:** 2027-01-08 (Christmas and winter results after the season)

**Hypothesis:** dedicated kids' coloring hubs with 7 original designs sorted
easy → detailed, a PDF per design and a print-all PDF, beat the thin or
off-intent results in each US top 10 and earn impressions within one window.

**KPI:** GSC impressions + clicks per hub URL (and its design pages);
downloads per collection once v1.F measurement exists (not tracked yet —
operator chose to ship without analytics, 2026-11-08).

**Baseline:** 0 impressions / 0 clicks (URLs new). Site-wide: Google still
lists `/` as "unknown to Google" and `/kids/` as "discovered – not indexed".

**Volumes:** Ahrefs (operator screenshots) vs Serpstat (treg, 2026-11-08),
US monthly SV / KD. The two disagree on KD by 15–50 points (different
scales); Serpstat's dog/dragon volumes (50 / 10) look broken. Ahrefs API
units were exhausted, so no third read.

| Hub (final URL) | Target keyword | Ahrefs SV/KD | Serpstat SV/KD | Gap seen in live US top 10 (DataForSEO, 2026-11-08) |
|---|---|---|---|---|
| `/kids/christmas-coloring-pages/` | cute christmas coloring pages (+ christmas coloring pages 135K/27 Serpstat) | 9.9K / 6 | 12.1K / 37 | Adobe Stock, 2 Pinterest pins, a paid PDF pack (mycoloringzone), posts dated 2020–2021 (designdazzle, Hallmark), Crayola category page |
| `/kids/winter-coloring-pages/` | winter coloring pages | 19K / 3 | 27.1K / 26 | #1 is a single Crayola page; Adobe Stock; 2 Pinterest pins; color-online widget; an adults-only set (woojr) — no kids' set sorted by age |
| `/kids/dog-coloring-pages/` | dog coloring pages (+ puppy 8K/0 inside) | 22K / 0 | 50* / 59 | 3 Pinterest pins, Shutterstock, color-online widget, single Crayola page. Puppy SERP shares results with dog (same 75-dog pin, homemade-gifts) → kept inside Dogs |
| `/kids/dragon-coloring-pages/` | dragon coloring pages | 21K / 0 | 10* / 52 | 5 of 8 results are Pinterest pins, an Etsy listing or an eBay listing |
| `/kids/monster-truck-coloring-pages/` | monster truck coloring pages | 8K / 0 | 22.2K / 37 | Narrower gap: dedicated sites with 36–50 PDFs (2xmonstertrucks, funcolorprints); several push branded trucks. Our angle: brand-free originals, levels, one print-all PDF |

\* Serpstat volume looks wrong for these two head terms.

**Not built:** Thanksgiving coloring pages (27K / 2 Ahrefs, 40.5K / 17
Serpstat) — Thanksgiving is 2026-11-26, 18 days out, on a site Google has
not indexed yet. Moved to v6.C for 2027 (live by mid-October).

**What shipped:** 35 imagemill designs (7 per hub; 2 truck designs redone
because the first versions had cartoon faces too close to a TV
character), 35 single-page Letter PDFs, 5 print-all PDFs, hub + detail
pages with BreadcrumbList / CollectionPage / FAQPage / ImageObject JSON-LD,
image sitemap entries, links from `/kids/` and between related hubs; Bible
Christmas ↔ general Christmas cross-linked.

**Result:** GSC 2026-11-08 → 12-10, hub plus its design pages, web / image impressions (all 0 clicks):

| Hub | Web imp (avg pos) | Image imp (avg pos) | Queries seen |
|---|---|---|---|
| Christmas | 3 (23) | 3 (68) | — |
| Winter | 2 (52) | 0 | — |
| Dogs | 8 (24) | 4 (26) | puppy coloring pages pdf |
| Dragons | 11 (64) | 0 | dragon coloring pages for preschoolers / printable pdf |
| Monster trucks | 1 (66) | 0 | — |

Total 25 web and 7 image impressions, out of 354 and 129 site-wide. Every hub
except monster trucks shows impressions on the hub URL itself, so all are indexed;
the hypothesis (impressions within one window) technically passed, but the counts are tiny.

**Learning:** 7-design hubs aimed at a head term earn almost nothing, even in
season: the Christmas hub got 3 web impressions in early December for a 135K/mo
term. The queries that did show up are long-tail ("puppy … pdf", "dragon … for
preschoolers"). Matches the competitor analysis (2026-11-30): ranking pages carry
28–80 pictures. These five hubs are v4.B / v4.C deepening candidates.


## 2026-11-08 — v2.B add-on: Thanksgiving hub (fast-ranking test)

**Status:** reviewed 2026-12-11 · **Next look:** 2027-10-15 (before Thanksgiving 2027)

**Hypothesis:** a new Thanksgiving hub can earn impressions before the holiday
(2026-11-26), even though the site isn't indexed yet. Added by the operator
after the v2.A review had deferred it ("sometimes Google ranks pages fast").

**KPI:** GSC impressions / clicks on `/kids/thanksgiving-coloring-pages/` and
its 7 design pages between deploy and 2026-11-26. Any impressions before the
holiday = test passed; zero = keep the page for 2027 and judge it then.

**Target:** thanksgiving coloring pages — Ahrefs 27K / KD 2 (operator), Serpstat 40.5K / KD 17.
**Gap seen (DataForSEO top 10, 2026-11-08):** mid-size blogs (DLTK, honeyandlime,
thebestideasforkids, hessunacademy, Monday Mandala, a Yahoo listicle) plus a
Pinterest pin; none sorts by age, and none has a blank "thankful tree" page.
**URL:** `/kids/thanksgiving-coloring-pages/` (7 designs, print-all PDF).

**Result:** passed. Impressions before the holiday: web 5 (first on 2026-11-13, avg pos 49),
image 22 on the hub (Nov 24–26, avg pos 35; 23 in the window); 0 clicks. Queries: pumpkin
pie coloring page / sheet, thankful tree coloring page printable free. After Nov 26 it
dropped to almost nothing (2 impressions to Dec 8).

**Learning:** Google did show a new hub within ~5 days on a barely-indexed site, and
image search reacted to the holiday peak; position was too low to get clicks. For 2027
the page has its indexing in place; it needs more designs and to be live by mid-October
(not yet in the PRD; v8.C doesn't list Thanksgiving).


## 2026-11-09 — Image sitemap submitted to GSC

**Status:** reviewed 2026-12-11

**Hypothesis:** submitting `image-sitemap.xml` directly in GSC (it was only
declared in robots.txt) gets coloring-page images indexed sooner and earns
Google Images impressions — the search surface parents browse for printables.

**KPI:** GSC image-search impressions (`type=image`) for the site; image
sitemap fetched with 0 errors.

**Baseline (2026-11-09):** 0 impressions / 0 clicks (28d, web); image search
not yet measured. `sitemap-index.xml` in GSC: 68 submitted / 0 indexed (last
fetched 2026-11-07; live sitemap now has 78 URLs). URL inspection: 6 of 10
sampled URLs indexed.

**What was done:** `uv run portfolio settings gsc submit-sitemap --site
lamill.store --url https://lamill.store/image-sitemap.xml` → submitted
(63 images), pending first fetch.

**Result:** fetched, last 2026-12-07, 0 errors, 0 warnings; 243 images listed (was 63).
(The API's "indexed" count shows 0 for every sitemap, so it says nothing.) Image search
2026-11-08 → 12-10: 129 impressions, 0 clicks, avg position 65.2, mostly Bible pages
(Noah's Ark, Christmas story) and the Thanksgiving hub.

**Learning:** Image impressions did start, but with no control group we can't say
the GSC submission caused them rather than normal crawling. Image positions (~65) are
far worse than web (~33), so image search isn't a shortcut yet. Keep the sitemap
submitted; nothing more to do.


## 2026-11-10 — Index snapshot: 76/78 indexed, 0 impressions

**Status:** shipped (reviewed 2026-11-20) · **Review:** 2026-11-17 (first-impressions check), then with the 2026-12-06 v2.B review

**Hypothesis:** now that 76 of 78 sitemap URLs are indexed, the first GSC
impressions (web or image) appear within 7 days, without any new content,
links or resubmission.

**KPI:** any non-zero GSC impressions (`type=web` or `type=image`) for the
site by 2026-11-17; the 2 pending URLs indexed by then.

**Baseline (2026-11-10):**
- URL inspection of all 78 sitemap URLs: 76 "Submitted and indexed" (PASS),
  all first crawled 2026-11-10 between ~00:09 and 05:03 UTC.
- 2 "Discovered – currently not indexed" (never crawled):
  `/kids/dragon-coloring-pages/dragon-campfire/`,
  `/kids/winter-coloring-pages/polar-bear-and-cub/` — siblings on the same
  template are indexed, so read as crawl queue, not quality.
- GSC performance 2026-11-07 → 2026-11-10 (`dataState=all`): 0 impressions,
  0 clicks, both web and image.
- Ahrefs Domain Rating: 0 (no referring domains).
- Sitemaps: `sitemap-index.xml` (GSC reports 68 submitted vs 78 live — cause
  unknown) and `image-sitemap.xml` (63 pages / 63 images), both fetched
  2026-11-10 with 0 errors.

**Why 0 impressions (working read, not verified):** indexed < 1 day; DR 0
puts new pages below the viewed results even for KD-0 terms; no branded
searches; GSC lags ~2 days. The crawl batch started ~00:09 UTC, before the
image sitemap submission (01:29 UTC), so the fast indexing can't be credited
to that submission.

**Result (reviewed 2026-11-20, 3 days late):** hypothesis passed. GSC 28d to
2026-11-20 (`dataState=all`): web 38 impressions / 0 clicks across 23 URLs;
image ~50 impressions / 0 clicks, almost all on `/kids/bible-coloring-pages/noahs-ark/`.
Both pending URLs now "Submitted and indexed" (dragon-campfire crawled
2026-11-13, polar-bear-and-cub 2026-11-11). Visible queries are long-tail,
one scene each ("coloring page of jesus calming the storm", "puppy coloring
pages pdf", "pumpkin pie coloring sheet"), positions 35–100. Best web URL
was a PDF: `/printables/the-angel-visits-mary.pdf`, 28 impressions, pos 6.4.
Image queries use "simple / outline / easy drawing" wording.
**Learning:** first impressions arrive without links or resubmission, but only
for single-design long-tail queries and PDFs. No hub head term shows yet (DR 0).
Follow-ups: v1.G (PDFs link back) and image-search alt wording — see the
2026-11-20 entry.


## 2026-11-20 — v1.G PDFs link back + image-search alt wording

**Status:** active · **Review:** 2026-12-18 (28 d after deploy)

**Hypothesis:** (1) PDFs rank on their own (the best web URL was a PDF at
pos 6.4), so a titled PDF with a clickable "lamill.store" footer turns PDF
impressions into site visits. (2) Alt text in searchers' words ("coloring page
for kids", "simple" for easy designs, "outline") lifts Google Images impressions
beyond the Noah's Ark page.

**KPI:** (1) GA4 sessions with `utm_source=pdf`; GSC clicks on `/printables/*.pdf`.
(2) GSC image impressions (`type=image`) and number of distinct pages with
image impressions.

**Baseline (28d to 2026-11-20):** PDF clicks 0; `utm_source=pdf` sessions 0
(the link didn't exist); image ~50 impressions on 3 pages (≈48 on Noah's Ark).

**Action:** all 73 PDFs rebuilt with footer, clickable link to the design's
page (`?utm_source=pdf&utm_medium=link`) and Title/Subject/Author metadata;
alt text and ImageObject `description` regenerated from `designAlt()` /
`printableAlt()` on every coloring image. No image files renamed.

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*


## 2026-11-20 — v1.E Bible sub-hubs: verses, preschool, characters, books of the Bible

**Status:** active · **Review:** 2026-12-18 (28 d after deploy)

**Hypothesis:** four Bible sub-hubs (6 pages each + print-all PDF) earn impressions on
long-tail queries the main Bible hub can't rank for: verse, character and
books-of-the-Bible searches, where the US top 10 is mostly adult verse art, charts,
Pinterest pins and paid Etsy packs.

**KPI:** GSC impressions + clicks for the 4 hub URLs and 24 detail URLs; image
impressions on the new pages; print-all downloads per set (v1.F `/api/stats`, action
`print-all`).

**Baseline (2026-11-20):** 0 impressions / 0 clicks (URLs new).

**Volumes:** Google Ads US monthly via DataForSEO (treg, 2026-11-20); no KD
(Serpstat and SE Ranking were out of capacity on treg).

| Hub | Target | US / mo | Live US top 10 (2026-11-20) |
|---|---|---|---|
| `/kids/bible-coloring-pages/verses/` | bible verse coloring pages | 2,900 | seekingscripture, Pinterest, blog roundups, adult verse art (joditt), Etsy paid bundle — few kids' verse pages with outline letters |
| `/kids/bible-coloring-pages/preschool/` | preschool bible coloring pages | 1,000 | established ministry sites (ministryspark 52 pages, christianpreschoolprintables, ministry-to-children, kids-bible-lessons) — hardest of the four |
| `/kids/bible-coloring-pages/characters/` | per-character terms | david 590, joseph's coat 480, esther 390, abraham 320, ruth & naomi 210, paul & silas 90 | "david coloring page": Pinterest ×2, Etsy, David & Goliath pages — king David with harp is open |
| `/kids/bible-coloring-pages/books-of-the-bible/` | books of the bible printable / coloring pages | 1,000 / 480 | charts and lists (answeredfaith, radiantpearl), Pinterest ×4, Etsy — almost no colorable versions |

Hub term "bible character coloring pages" is only 70/mo, so characters were chosen
by individual name volume. Higher-volume verse topics not yet built: fruit of the
spirit 1,900 (one page shipped), armor of god 880 (one page shipped).

**What shipped:** 24 imagemill images ($0.26). Verse and books pages are composed:
the picture is generated and the words are set in code (`scripts/typeset_pages.py`,
Baloo 2). Verses use the WEB with "the LORD" for "Yahweh". Also: 24 detail pages,
4 hubs, 28 PDFs (24 singles + 4 print-all), `public/image-sitemap-text.xml` for the
12 composed images, and links from `/kids/` and the main Bible hub.

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*


## 2026-11-21 — v2.D validation: princesses, musical instruments, ballet, flowers

**Status:** active (evidence for v2.E) · **Review:** with the v2.E hubs, 28 d after deploy

**Data:** Google Ads US monthly volume via DataForSEO; DataForSEO Labs KD; live US top
10 via treg (2026-11-21); total ≈ $0.11. DataForSEO KD came back 0–5 for every term,
including 40K+ head terms, so it does not separate these themes. The decision rests on
the top 10, not on KD.

| Hub (final URL) | Target | US / mo | Long tail inside | Live US top 10 | Gap we can beat | Verdict |
|---|---|---|---|---|---|---|
| `/kids/princess-coloring-pages/` | princess coloring pages | 40,500 (printable 5,400) | castle 590, unicorn princess 390 | Crayola Disney #1, Disney PDF #3, littlecolorables (Disney names), mondaymandala 500 pages, yaycoloringpages, Pinterest, Etsy | intent is largely Disney, which we can't serve; original-princess results do rank (mondaymandala, yay). No age-sorted kids' set. Realistic target is the long tail (castle, unicorn princess, princess and dragon), not the head term at DR 0 | keep, long-tail focus |
| `/kids/musical-instrument-coloring-pages/` | music coloring pages / musical instruments coloring pages | 2,400 / 880 | guitar 1,600, music notes 880, piano 590, violin 480, drum 390, electric guitar 320, trumpet 210 | Crayola music & dance, Pinterest, mondaymandala 49, preschoolplayandlearn 47 instruments, thecolor (online), a paid 151-page bundle, first-school, Crate & Barrel, Etsy | kids' set sorted by age with one instrument per page plus a band scene. "Guitar coloring page" has its own dedicated collections (mondaymandala 30, colorconfetti 30, iheartcraftythings 50), so a separate guitar hub would be justified later. One hub per operator 2026-11-21 | keep |
| `/kids/ballerina-coloring-pages/` | ballerina / ballet coloring pages (one cluster) | 6,600 | dance 1,600, ballet shoes 170 | homemade-gifts, mondaymandala 37, Pinterest, coloring.ws (cute), Vecteezy stock, thecolor (online), YouTube | Google's related searches show unmet asks: "black ballerina", "boy ballerina", "easy ballerina". Set includes a boy dancer and dancers with different hair and features, sorted easy to detailed | keep — strongest gap |
| `/kids/flower-coloring-pages/` | flower coloring pages | 60,500 (seasonal peak 90,500 Apr–May) | rose 3,600, sunflower 1,900, tulip 1,900 (spring), daisy 1,300, easy flower 1,000 | Crayola adult flowers #1, abcmouse 200+, mondaymandala 66, Pinterest ×2, Crayola plants, Adobe Stock, homemade-gifts 100+ | head term held by big sites. Named-flower detail pages (rose, sunflower, tulip, daisy) are the realistic entry. Live by spring 2027 for the peak | keep, named-flower focus |

URL choice: "ballerina coloring page(s)" and "ballet coloring pages" share one cluster
volume (6,600). Ballerina is the phrasing people type and matches the top results, so
the hub is `/kids/ballerina-coloring-pages/` (PRD candidate was `ballet`). Flowers
also appear in v6.D, which was left unchanged (operator 2026-11-21).

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*


## 2026-11-21 — v2.E: princess, musical instrument, ballerina, flower hubs

**Status:** active · **Review:** 2026-12-19 (28 d after deploy)

**Hypothesis:** the four v2.D hubs earn impressions first on their long tail
(named flowers, guitar/piano/violin, unicorn princess and princess castle, boy and
curly-hair ballerina pages), not the head terms. The ballerina hub moves first,
because the v2.D top 10 left its related searches unanswered.

**KPI:** GSC impressions + clicks per hub and per design URL; image impressions;
`print-all` and `pdf` downloads per hub in `/api/stats`.

**Baseline (2026-11-21):** 0 impressions / 0 clicks (URLs new). Evidence and target
volumes are in the 2026-11-21 v2.D entry.

**What shipped:** 28 imagemill designs ($0.31), 7 per hub sorted easy → detailed;
28 PDFs + 4 print-all PDFs; hub + detail pages with the same schema as v2.B; links
from `/kids/` and the homepage. The sitewide descriptions now list the new themes.

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*


## 2026-11-21 — v2.F: unicorn coloring pages

**Status:** active · **Review:** 2026-12-19 (28 d after deploy, with v2.E)

**Hypothesis:** like flowers, the head term ("unicorn coloring pages", 49,500/mo) is
held by Crayola and big roundups (mondaymandala 81, sarahtitus 100+, abcmouse 90+,
printabulls 150, online-coloring 207), so impressions come first from named
long-tail pages: rainbow unicorn (1,900), unicorn cake (390), pegasus (880),
baby unicorn, unicorn head.

**KPI:** GSC impressions + clicks for `/kids/unicorn-coloring-pages/` and its 7
design URLs; `pdf` / `print-all` downloads in `/api/stats`.

**Baseline (2026-11-21):** 0 / 0 (URLs new). Volumes: Google Ads US via DataForSEO
(treg, $0.09); top 10 via treg.

**What shipped:** 7 imagemill designs ($0.08): head, baby, rainbow, cake, pegasus
(winged, no horn), forest, family. 7 PDFs + a print-all PDF. Linked from `/kids/`,
the homepage and the princess hub.

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*


## 2026-11-21 — Ballerina hub: boy dancer removed

**Status:** shipped (change to the v2.E ballerina hub)

**Action:** operator 2026-11-21: removed the boy ballet dancer design (page, picture,
PDF) and every mention of it in the hub text and FAQ. Regenerated the Ballet Class
picture with an all-girl class ($0.01). The ballerina hub now has 6 designs. The
v2.D and v2.E entries above still mention a boy dancer; that was the plan as built
on that day.

**Effect on KPI:** the "boy ballerina" related search named in v2.D is no longer
targeted. Judge the hub on "ballerina coloring pages" and its other long tail.

## 2026-11-30 — v3.A validation: winter subjects + Easter

**Status:** active (evidence for v3.B/v3.C) · **Review:** 28 d after each hub deploys

**Data:** Google Ads US monthly volume via DataForSEO (avg; peak month in brackets);
live US top 10 via treg (crawl4ai, 2026-11-30); total ≈ $0.23. Ads competition is
advertiser competition, not ranking difficulty; the verdict rests on the top 10.

| Hub (proposed URL) | US / mo | Live US top 10 | Gap we can beat | Verdict |
|---|---|---|---|---|
| `/kids/mitten-coloring-pages/` | 880 (Dec–Jan 4,400) | Crayola single sheet #1, twistynoodle single page, Pinterest ×2, supercoloring search, mondaymandala 26, TPT, wunderkiddy single | mostly single pages and search results; no age-sorted kids' set | **strong** |
| `/kids/hot-cocoa-coloring-pages/` | 1,600 (Dec 8,100) | mondaymandala 28 ("hot chocolate"), Pinterest, TPT, Etsy, iheartcraftythings 30, Dreamstime, Facebook, coloringall | thin: stock, Etsy and Facebook on page 1 | **strong** |
| `/kids/polar-bear-coloring-pages/` | 1,900 (Jan 6,600) | abcmouse, Pinterest, mondaymandala 42, fws.gov single page #4, artycraftykids, iStock, Crayola single | a single government page ranks #4; only 7 organic results | **keep** |
| `/kids/penguin-coloring-pages/` | 9,900 (Jan 27,100) | abcmouse 30+, homemade-gifts 35, mondaymandala 41, Pinterest, Crayola, reallycolor, bipbapbop 30, iStock | crowded with 30–41-page collections; related asks: easy, cute, realistic | keep, long-tail (easy/cute) |
| `/kids/snowman-coloring-pages/` | 2,900 (Dec 14,800) | abcmouse 50+, mondaymandala 47, Pinterest, Crayola, homemade-gifts, easypeasyandfun, Etsy, Shutterstock, craftprofessional 50+, YouTube | crowded; the December peak lands before a new hub is indexed | **defer to next winter** |
| Easter (religious angle) | 33,100 (Mar 201,000) | Crayola, abcmouse 50+, Pinterest, yaycoloringpages, mondaymandala 500, thecolor, Adobe Stock, homemade-gifts 64 | head term out of reach; related searches show "religious Easter coloring pages" and "Easter coloring pages Jesus", which the top 10 doesn't serve | keep, religious angle only |
| Palm Sunday | 1,300 (Mar 12,100) | Pinterest board, coloring.ws, sermons4kids, Facebook, orientaltrading blog, ministry-to-children single, Etsy, thecatholickid (paywall), TPT | single pages and paywalls; we already have "Jesus rides into Jerusalem" | **strong** |
| `jesus coloring pages` | 6,600 (Apr 9,900) | 6 of 8 results are Pinterest pins (3 non-US), esle.io | page 1 has almost no real site; mondaymandala 51 sits in the AI overview | **strong** |

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*

## 2026-11-30 — v3.B: mitten, hot cocoa, polar bear, penguin hubs

**Status:** active · **Review:** 2026-12-28 (28 d after deploy), again 2026-01-31 after the January peak

**Change:** four one-subject hubs, 7 pages each: 6 new imagemill designs (2 easy, 2
medium, 2 detailed; ≈ $0.27) plus the existing winter design shown as a card linking to
its current URL (`home: "winter"`, no second page, no redirect). Print-all PDF per hub.
The winter hub now links to all four; the homepage feature rotated to Christmas.

**Hypothesis:** one-subject hubs with a clear easy → detailed spread rank for their
subject query where the mixed winter hub can't. Targets: mitten (Dec–Jan 4,400), hot
cocoa (Dec 8,100), polar bear (Jan 6,600), penguin (Jan 27,100; long tail: easy, cute).

**Measure:** GSC web + image impressions and position per hub URL; prints/PDFs per hub
from the v1.F counter.

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*

## 2026-11-30 — v3.C: Easter Bible and Jesus coloring hubs

**Status:** active · **Review:** 2027-02-28 (indexing before the March peak), again 2027-04-15 after Easter

**Change:** `/kids/bible-coloring-pages/easter/`, 8 pages in Holy Week order (6 new + Palm
Sunday and the empty tomb borrowed from the main Bible set), and `/kids/jesus-coloring-pages/`,
12 pages (4 new + 8 existing Jesus story pages). Borrowed pages show as cards linking to
their existing URLs (`cards` in site.ts); no new detail pages for them. 10 imagemill
designs ≈ $0.13 including two redos: the cross page was first drawn close-up (redone as
three small crosses on a far hill), and the healing page had a modern bedroom (redone
in a first-century house).

**Hypothesis:** the religious Easter angle and a real Jesus hub rank where page 1 is
weak: Palm Sunday (Mar 12,100; single pages and paywalls) and "jesus coloring pages"
(6,600; 6 of 8 results are Pinterest pins). The general "easter coloring pages" head
term is not a target.

**Measure:** GSC impressions and position for both hub URLs and the new detail pages
(last supper, he is risen, jesus on the cross); prints/PDFs from the v1.F counter.

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*

## 2026-11-30 — Competitor analysis: dedicated coloring sites

**Status:** reference (evidence for PRD v3.D, v4) · **Review:** redo at the v4.A planning lock

**Data:** DataForSEO Labs competitors of mondaymandala.com (top 1,000 by shared keywords, US,
modelled organic traffic), bulk referring domains for 39 sites, homepage + sitemap probes for 38
sites, word/picture counts on 12 ranking pages; total ≈ $0.17. "Dedicated" = ≥ 50 % of a site's
ranked keywords shared with mondaymandala. Traffic = DataForSEO modelled US visits/month, not measured.

**Size:** 249 dedicated sites in the top 1,000; still ~30 per 200 at rank 1,000, so an estimated
400–600 with measurable US Google traffic (extrapolation). By traffic: ≥ 1M: 1 (mondaymandala
3.19M); 100K–1M: 11; 10K–100K: 49; 1K–10K: 110; < 1K: 78. Brands outside the count: Crayola
4.67M, abcmouse 2.39M, homemade-gifts 1.32M.

| Site | US visits/mo | Ref. domains | Sitemap URLs | Ads |
|---|---|---|---|---|
| mondaymandala.com | 3,189,305 | 18,208 | 1,271 | Mediavine |
| supercoloring.com | 302,003 | 73,177 | — | AdSense |
| coloringbunny.com | 217,403 | 340 | — | Mediavine |
| sketchjoy.com | 211,654 | 276 | 212 | Mediavine |
| littlecolorables.com | 194,636 | 60 | 268 | Journey |
| coloring.ws | 91,856 | 8,028 | — | — |
| creativekidscolor.com | 77,334 | 412 | 188 | Ezoic |
| colorconfetti.com | 30,953 | 417 | 2,718 | Ezoic |
| craftprofessional.com | 29,688 | 1,847 | 525 | Mediavine |
| bipbapbop.com | 26,718 | 196 | 167 | — |
| coloringzebra.com | 26,393 | 85 | 3,553 | Mediavine |
| 100coloringpages.com | 16,056 | 143 | 49 | Journey |
| coloringoo.com | 3,403 | 10,851 | 6,834 | Ezoic |
| coloringplayzone.com | 3,672 | 114 | — | Ezoic |
| lamill.store | ~0 | 2 | 145 | — |

Ranking pages for our subjects: mondaymandala penguin 1,349 words / 42 pictures; craftprofessional
snowman 1,781 / 57 (13 level sections); iheartcraftythings hot chocolate 2,005 / 34; bipbapbop
penguin 394 / 79; yaycoloringpages Easter 1,164 / 38. Ours at the time: penguin hub 337 / 7,
Jesus hub 536 / 12.

**Learning:** the middle tier wins on pictures per subject page and on number of subjects, not
on links (little correlation below 100K visits) or on a commercial operation (display ads pay for
volume but don't explain rank). Do-more / do-less list: `AI_AGENTS.md` § Content strategy.
Monetization deferred until impressions and clicks are up (operator 2026-11-30).

## 2026-11-30 — v3.D: seasonal hubs deepened

**Status:** active · **Review:** with v3.B (2026-12-28, 2027-01-31) and v3.C (2027-02-28)

**Change:** applying the competitor analysis (same day): mitten, hot cocoa, polar bear and
penguin hubs 7 → 27 designs each (20 new each: 7 easy, 7 medium, 6 detailed, incl. "realistic"
and "kawaii/cute" pages that match Google's related searches); Easter 8 → 16 pages (8 new, incl.
3 easy); Jesus 12 → 27 (12 new + 3 existing pages as cards). Hub text rewritten: 600–800 words
on the page (was ~340–540), 5 sections + 4–5 FAQs. 100 imagemill designs ≈ $1.10, no redos.

**Hypothesis:** pictures per subject page is the gap to the middle tier (ranking pages carry
28–80 pictures); at 27 the hubs are inside that range and should gain image and web impressions
on the subject term and its easy/cute/realistic variants.

**Measure:** per hub, GSC web + image impressions and average position before/after; long-tail
queries containing easy / cute / realistic / template.

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*

## 2026-12-11 — v4 validation: winnable seasonal and narrow terms

**Status:** active (evidence for v4.E–v4.G) · **Review:** 28 d after each hub deploys

**Data:** Google Ads US monthly volume via DataForSEO for 144 "<subject> coloring pages"
terms (avg; peak month in brackets); DataForSEO Labs keyword difficulty; live US top 10
via treg (crawl4ai, 2026-12-11); related keywords for 6 existing hubs; total ≈ $0.23.
KD came back 0–5 for nearly every term (train 68, Easter 17, Christmas 12 are the
exceptions), so it does not separate winnable from unwinnable here; the verdict rests on
who holds page 1. "Weak" = mostly Pinterest pins, Etsy, stock sites or bare PDF files.

| Term | US / mo (peak) | Live US top 10 | Verdict |
|---|---|---|---|
| st patricks day coloring pages | 14,800 (Mar 135,000) | 7 of 9 Pinterest pins, karenswhimsy, justaddcrayons | **winnable** → v4.E |
| leprechaun coloring pages | 4,400 (Mar 40,500) | 5 Pinterest pins, iStock, 2 small blogs | **winnable** → v4.E |
| easter bunny coloring pages | 6,600 (Mar 33,100) | 6 Pinterest pins, a bare PDF, 2 blogs | **winnable** → v4.F |
| earth day coloring pages | 5,400 (Apr 60,500) | 6 Pinterest pins, 2 bare PDFs, littlebins | **winnable** → v4.F |
| axolotl coloring pages | 18,100 (May 22,200) | 6 Pinterest pins, a shop | **winnable** → v4.G |
| groundhog day coloring pages | 1,300 (Feb 12,100) | 3 Pinterest, Etsy, but sets of 25 and 87 at #1/#4 | middling; too late for 2027 |
| lunar new year coloring pages | 880 (Feb 8,100) | HP, ABCmouse, Crayola + Pinterest, Etsy | middling |
| presidents day coloring pages | 720 (Feb 6,600) | mondaymandala, printabulls, TPT, Facebook | middling |
| valentines day coloring pages | 27,100 (Feb 246,000) | Crayola, ABCmouse, TPT, mondaymandala 42 | hard |
| heart coloring pages | 18,100 (Feb 49,500) | mondaymandala 60, homemade-gifts 64, ABCmouse | hard |
| easter egg coloring pages | 9,900 (Mar 60,500) | ABCmouse 35, Crayola, homemade-gifts 46, mondaymandala 43 | hard |
| spring coloring pages | 40,500 (Apr 201,000) | Crayola, ABCmouse 300+, mondaymandala 70 | hard |
| mothers day coloring pages | 14,800 (May 135,000) | ABCmouse, Crayola, HP, mondaymandala 49 | hard |
| dinosaur coloring pages | 40,500 | Crayola, ABCmouse, littlecolorables 400+ | hard |
| capybara coloring pages | 12,100 | mondaymandala 50, sketchjoy 40, coloringbunny 36 | hard |
| martin luther king coloring pages | 1,900 (Jan 18,100) | Crayola, mondaymandala, blogs | skipped: real-person portraits |

**Narrow terms inside existing hubs (for v4.C):** puppy 18,100 (own hub candidate), cute dog
2,900, cute puppy 2,900, realistic dog 880, breeds (golden retriever 1,600, German shepherd
1,600, dachshund 1,900, husky 1,300, corgi 1,300, pug 1,300); dragon: cute 1,600, realistic
1,300, scary 260; princess: fairy princess 480, easy 320; monster truck: printable 1,600
(the rest are branded trucks, skipped).

**Learning:** for this site, Pinterest-held page 1s on holidays with a sharp peak are the
opening; the big-volume evergreen and holiday heads are owned by sets of 35–400 pages.

## 2026-12-11 — v4.K: page titles renamed to searched names

**Status:** active · **Review:** 28 d after deploy

**Change:** five Bible story pages keep their URLs but take the name people search
(Google Ads US / mo via DataForSEO, 2026-12-11): Daniel and the Lions → Daniel in the
Lions' Den (720), Jonah and the Big Fish → Jonah and the Whale (1,000), Jesus Is
Baptized → Baptism of Jesus (390), Jesus Calls the Fishermen → Fishers of Men (210),
Jesus and Thomas → Doubting Thomas (110). PDF titles rebuilt to match.

**Hypothesis:** single-subject pages already reach the top 10 for their exact noun
("princess castle coloring page" pos 4, "king david coloring sheet" pos 8, GSC
2026-11-01 → 12-10); matching the title to the searched name earns impressions on
these terms.

**Measure:** GSC impressions and position per renamed URL, before (pull the 28-day baseline on deploy day) and after.

**Result:** *(fill on review day)*
**Learning:** *(fill on review day)*
