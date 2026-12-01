# AI Agent Context — lamill.store

## Summary

*one paragraph: what this site is, what it does*

LaMill Store is the hub for LaMill’s ecommerce storefronts. It connects free Kids’ Activities (printable coloring pages), LaMill’s Etsy shop, and a separate physical goods store; the last two are “coming soon”. Parents are the first cohort, testing how free products attract and retain visitors. It does not sell services to other businesses.

## Audience

*one sentence: who this is for (broad demographic)*

Shoppers of LaMill’s storefronts — first, parents looking for free, screen-free activities for their kids.

## ICP

*the specific ideal customer — demographics, pain points, what they use today. More detail than Audience: Audience is the broad demo ("homeowners with EV chargers"), ICP is the specific targetable subset ("Tesla owners in CA who installed in last 90d, paid $2k+")*

Parents of children aged 5–9 who search for free printable coloring pages and activities, print at home, and come back for new themes and seasons. Etsy and physical goods customers follow when those storefronts open.

## Goals

*1-2 sentences: primary business / product goal*

Grow LaMill’s storefronts, starting with organic traffic to free kids’ printables. Measure downloads, repeat visits, and referrals before adding payments.

## Tech stack

Astro project under the sites/* workspace. Build path goes
through the parent `sites/Makefile` (Docker-orchestrated) which delegates
per-stack work to the central builder at `~/work/projects/builder/`.

## Project structure

- `src/` — application source
- `public/` — static assets copied to `dist/` at build (favicons, OG images, `_headers`)
- `docs/` — PRD, Prompts log
- `Makefile` — thin forwarder to `../Makefile`
- `wrangler.jsonc` — Cloudflare deploy config
- `scripts/` *(if present)* — ingester or build-time helpers
- `functions/` — Cloudflare Pages Functions (download + print counter); shared logic in `src/server/events.ts`
- `migrations/` — D1 schema for the counter

## Building info

All dev work runs inside the parent `sites1` docker container. The host doesn't
need Node/pnpm installed; the container does. The parent `Makefile`
(`../Makefile` from this dir) is the canonical entry point.

### Why docker

- Pinned Node + pnpm versions match Cloudflare's build env.
- Avoids polluting the host with per-project node_modules.
- Same image serves every sibling project under sites/.

### Common Makefile targets

This project's local `Makefile` forwards every target to `../Makefile` with
`proj=lamill.store`, so these all work either from this dir or from `sites/`:

| Command | What it does |
|---|---|
| `make buildsh` *(from `sites/`)* | Drop into a bash shell inside the docker container at `/usr/src/app` (= `sites/` mounted in). |
| `make run` *(from here)* / `make run proj=lamill.store` *(from `sites/`)* | `pnpm install` then start dev server (auto-detected). |
| `make check-vite proj=lamill.store` | Start the dev server, skipping install. |
| `make test proj=lamill.store` | `pnpm install` + `pnpm build` + `pnpm test`. **Hard-fails outside docker** — `make buildsh` first, or `docker exec`. |
| `make deps` | Install pnpm globally (image bootstrap). |
| `make clean` *(from `sites/`)* | Remove root `package.json`, lockfile, node_modules. Don't run inside a project dir. |

### Running Make targets from a Claude Code session

The Bash tool runs on the host as `vijo`, not inside docker. To execute a
target inside the container, find the running container and `docker exec` in:

```bash
docker ps                                               # find the sites1 container name
docker exec -w /usr/src/app <name> make test proj=lamill.store
```

## Deployment info

- **Platform:** Cloudflare Workers (Static Assets) — *not* Vercel.
- **Config:** `wrangler.jsonc` at the repo root — points `assets.directory` at `./dist` and uses `not_found_handling: "single-page-application"` for SPA client-side routing.
- **Headers:** `public/_headers` — cache (`/assets/*` immutable, HTML no-cache) + security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`). Vite copies `public/` into `dist/` at build, so the file ships with the assets.
- **Build:** `pnpm build` → `dist/`. Wrangler picks up `dist/` via `wrangler.jsonc`.
- **Deploy:** `wrangler deploy` (locally) or via Cloudflare's Git integration on push.
  Initial GitHub repo + CF Pages project setup is automated by the portfolio CLI:
  `cd ../portfolio && make run ARGS="deploy lamill.store"` runs `gh repo create` and
  POSTs to the CF Pages API with `build_command="pnpm run build"` set explicitly
  (avoids the bun-detection trap kwizicle.com hit). Idempotent; safe to re-run.
- **Vite version:** must be ≥ 6.0.0 — Wrangler's Vite integration rejects Vite 5.
- **Env vars:** set `VITE_*` vars (e.g. `VITE_GA_ID`) in the Cloudflare Workers project's environment-variable settings — they're inlined at build time.
- **Live URL:** https://lamill.store/  *(update once first deploy succeeds)*
- **Canonical host:** the **apex** (`https://lamill.store/`) is the ONLY canonical host fleet-wide — `www` and `http` must 308→apex, and there is no `www`-canonical option. Set Astro's `site: "https://lamill.store"` (apex, never `www`) so every `<link rel="canonical">` and the generated sitemap `<loc>` URLs use the apex. Enforced by CHECK_150 (redirect) + CHECK_158 (canonical tags) + CHECK_159 (sitemap) + CHECK_160 (GSC-registered sitemap).
- **Legacy:** if a `vercel.json` or `.vercelignore` is present from a Lovable export, it's inert on Cloudflare and safe to delete.

### Download + print counter

The site runs as a **Cloudflare Pages** project (`lamill-store`, built from git).
`portfolio project hosting lamill.store` confirms this; the Workers-style
`wrangler.jsonc` is ignored by Pages builds. The counter shipped in v1.F and
uses Pages Functions with D1:

- `functions/printables/_middleware.ts` counts every PDF download
  server-side. That covers a single design (`pdf`), a whole set (`print-all`),
  and direct hits from off-site (source `direct`). Images pass straight through.
- `functions/api/event.ts` receives `POST /api/event` pings. The detail-page
  Print button and Ctrl/Cmd+P send them through the `beforeprint` event. The
  v2.C share button will send `action: "share"`.
- `functions/api/stats.ts` serves `GET /api/stats?key=<STATS_TOKEN>&days=28`,
  the operator's totals view. It returns 404 without the key.
- **Privacy:** no cookies. D1 stores only day × page × collection × action ×
  source counts. IP addresses are held in memory for rate limiting
  (30 events/min per IP, per isolate) and never written. Bots and link
  previews are skipped by user agent. For a PDF, only the first byte range
  counts.
- **Binding:** D1 database `lamill-store-events`, bound as `DB` in the Pages
  project settings. Schema: `migrations/0001_daily_counts.sql`. Without the
  binding, every function is a no-op: pages and PDFs still serve, nothing is
  counted.
- **Cost:** every `/printables/*` request now invokes a Function, images
  included. The Pages Functions free plan allows 100k requests/day.
- **Local test:** inside the container, run `npx wrangler@4 pages dev` with a
  scratch `wrangler.jsonc` that declares the D1 binding. Run it from a temp
  dir, not the repo.

## Content strategy

*what content this site needs — page types, initial topics, format mix (long-form vs reference vs tool)*

Link each storefront from the homepage. Kids’ Activities is the first live storefront; the Etsy shop and physical goods store appear on the homepage as “coming soon.” Start by publishing free Bible-based coloring pages, puzzles, and mazes; everyday themes come later (phase not yet placed — see `docs/prd.md` § Open questions). Add Etsy shop profiles and a physical goods catalog when those storefronts open.

**Page strategy (as of 2026-11-30): thick hubs, thin design pages.**

- **Hubs** (16 pages, ~314 words each: card grid, print-all PDF, guidance, FAQ, schema) target the head terms such as "unicorn coloring pages".
- **Design pages** (129 pages, ~80 words, one unique sentence each) target Google Images and long-tail searches.
- **PDFs** rank on their own sometimes and link back to the site (v1.G).

**First-month GSC, 2026-11-01 to 11-28:**

- Web: 129 impressions, 2 clicks, average position 22.6. Images: 100 impressions, 0 clicks, average position 65.8.
- Both clicks came from long-tail searches: "john 3:16 coloring pages" (position 6) and a preschool PDF. Ballerina design pages already rank 4–8.
- Hubs show mostly in image search, at positions 35–90. Their head terms are dominated by established sites.
- Indexing is not the blocker: 224 pages were indexed and 5 not indexed on 2026-11-26.

**Working read:** the likely path is many design pages each winning a small search, not hubs winning head terms. Keep the hubs for linking and print-all; they are a slow bet on a new site.

**Competitor learnings (2026-11-30; data in `docs/growth.md`).** There are an estimated 400–600 dedicated coloring sites with measurable US Google traffic. We compete with the middle tier (10K–100K US visits a month, about 49 sites). They win with pictures per subject page, not with links or text:

Do more of:
- **Pictures per subject page.** Ranking pages carry 28–80 pictures; ours carried 7. Grow every hub to 25–40 designs (PRD v3.D, v4). Images cost about $0.011 each.
- **Level sections that match searches.** Easy, cute and detailed sections line up with the related searches Google shows ("easy penguin coloring pages").
- **One hub per searchable subject.** A penguin hub, not just penguins inside a winter hub. Breadth comes from many subjects × deep pages.
- **Useful hub text, 900–1,500 words.** Ranking pages run 400–2,000 words; tips by age, how to color the subject, uses at home and school.
- **Weak top 10s.** Aim where page 1 is single pages, Pinterest pins, stock sites or paywalls (mitten, hot cocoa, Palm Sunday, Jesus).

Do less of:
- **One-picture design pages as the ranking unit.** About 80 words and one unique sentence each; middle-tier sites put the pictures on the subject page. v4.A decides keep, enrich or noindex.
- **Link building as the lever.** Middle-tier sites rank with 60–500 linking domains (littlecolorables: 195K visits, 60 linking domains). Some links still matter (we have 2), but they are not the gap.
- **Head terms owned by brands.** Crayola and abcmouse hold "easter coloring pages" and similar terms; take the angle they don't serve.
- **Mixed theme hubs as a ranking play.** Keep the winter hub for browsing; the subject hubs do the ranking.
- **Monetization.** Almost every competitor runs display ads, but none for us until impressions and clicks are up (operator 2026-11-30).

### Post-deploy checklist (do these once after the first successful deploy)

- [ ] Verify in **Google Search Console** at https://search.google.com/search-console — add as `sc-domain:lamill.store` property; verify via DNS TXT record. Until this is done, no SEO traffic data is observable for this site (and the workspace-wide `30 commercial sites with traffic` goal can't credit it).
- [ ] Submit the sitemap (`https://lamill.store/sitemap-index.xml` — the apex host; `@astrojs/sitemap` emits `-index`, not `/sitemap.xml`) inside GSC. *(The deploy pipeline auto-submits the robots.txt-declared sitemap; this is the manual fallback.)*
- [ ] Update the **Live URL** above with the actual deploy URL.
- [ ] Run `make run ARGS="cleanup"` from `sites/portfolio/` so `data/portfolio.json` reflects the new project's state (and `project status lamill.store` resolves cleanly).

### Image search wording

Google Images is a real search surface here. In GSC (28 days to 2026-11-20), about
50 image impressions came from searches like "simple noah's ark outline",
"noahs ark simple drawing" and "printable simple noah's ark coloring page":
searchers type *simple / easy / outline / for kids / coloring page*.
Every coloring image must follow these rules:

- **Alt text comes from the helpers. Never hand-write it.** Use `designAlt(d)`
  (`src/config/coloring.ts`) for theme designs and `printableAlt(p)`
  (`src/config/site.ts`) for Bible pages. Pattern: `<Title> coloring page for kids,
  <look> black-and-white outline: <what the picture shows>`.
- **"Simple" only where true.** Only `easy`-level designs get "simple"; `detailed`
  ones get "detailed". Don't stuff modifiers onto pictures they don't describe.
- **The `what it shows` part names concrete objects**, e.g. "puppy curled up
  asleep in a round dog bed". Image searchers type objects, not moods.
- **JSON-LD `ImageObject.description` uses the same alt text.** Use
  `withDescription()` in `src/lib/image-ld.ts`, which overrides the imagemill
  export at render time.
- **Never rename an image file that is already published.** Its URL is what
  Google Images has indexed. For new designs, choose the file stem with the
  search in mind (`<topic>-<object>`).
- **Future designs:** for topics with "simple / easy drawing" searches, include
  at least one genuinely simple, chunky-line design per collection.

### Printable PDFs

Google ranks the PDFs as standalone results; a PDF has ranked at position ~6.
Every PDF therefore links back to the site (shipped in v1.G):

- `scripts/printable_pdfs.py` prints a "More free coloring pages at lamill.store"
  footer on every page, makes it a clickable link to the design's page
  (`?utm_source=pdf&utm_medium=link`), and sets the PDF Title, Subject and Author.
- It reads titles and URLs from `src/data/printables.json`, which is generated
  from the config. After adding designs, run
  `docker exec -w /usr/src/app/lamill.store sites1 node scripts/printables-manifest.ts`,
  then `uv run scripts/printable_pdfs.py` (add `--force` after changing the layout).
  `src/__tests__/printables-manifest.test.ts` fails if the JSON is stale or a PDF
  has no entry.
- **Pages with words (verses, books of the Bible).** imagemill draws only the
  picture, in the top half of the page (CSV rows `<stem>-art`, `publish=no`).
  `uv run scripts/typeset_pages.py` adds the words in code, using the font
  bundled in `scripts/fonts/`, and writes the final `.png`/`.webp` plus
  `public/image-sitemap-text.xml`. imagemill owns `image-sitemap.xml`, so
  don't edit that file by hand. Never ask the image model to draw text. Order:
  imagemill run → typeset → manifest → PDFs.

## How to run

```bash
# from this dir, after `make buildsh` from sites/:
make deps      # → pnpm install via the central builder
make run       # → dev server
make build     # → dist/
make test      # → pnpm install + build + test (must be inside container)
```

## How this project is checked

This project is enforced against shared sites/* conventions by
`portfolio project check lamill.store` (run from `sites/portfolio/`).
Conformance is driven by the universal check catalog (CHECK_*) —
e.g. CHECK_020 (own-git-repo), CHECK_002 (has-ai-agents-md),
CHECK_007 (has-docs-prompts), CHECK_008 (has-docs-growth — `docs/growth.md`
exists — the per-project growth-experiment log; see Growth log section
below), CHECK_001 (has-readme), CHECK_009 (has-gitignore), CHECK_035
(vite-version-ok), CHECK_003 / CHECK_004 (AI_AGENTS.md `## Building info` +
`## Deployment info` headings). See the full catalog with
`portfolio check catalog`. The bootstrap output satisfies all of these on
day zero — keep it that way.

If `project check` flags a regression, fix it. v6.C's `portfolio project fix`
will eventually auto-fix; until then, hand-edit.

## Growth log — per-project experiment tracker

`docs/growth.md` is this project's append-only log of growth experiments
(content, SEO, marketing, structural changes). Each entry is a dated H2
with a measurable hypothesis + KPI + observation window (default 28d).
Read **the full workflow inside `docs/growth.md`** — it's self-sustaining
so you don't have to remember the lifecycle from outside the file.

Update it whenever you do something growth-relevant on this site. The
data source is GSC (`portfolio gsc sync` from the portfolio dir); this
file narrates *why*.

## Strategy reminder — ship fast, let the market decide

This sites/* workspace is shipping commercial sites toward a
**30-site SEO-traffic goal**. The convention is **build & ship fast,
then let GSC data drive what to invest more in.** Don't over-polish
before launch. Get a minimum-viable version live, indexed, then
iterate on whichever sites actually attract traffic.

Translation for this project: prefer shipping over perfection. The
SEO baseline files (`public/robots.txt`, `public/sitemap.xml`),
deploy config, and dev tooling (`vitest`) are pre-scaffolded so you
can ship today.

## Versioning

This project follows the sites/* **canonical versioning convention** (defined
in `sites/portfolio/AI_AGENTS.md`):

- **`vN`** — major capability tier. Each is a coherent shipped capability and
  may break compat with the previous tier. SemVer-MAJOR semantics.
- **`vN.X`** — phase letter within a tier (A / B / C / …). Internal slicing of
  build work; signals "order/scope can shift." Each phase still ships
  independently.
- **`vN.X.Y`** — numeric sub-phase for follow-up work that lands AFTER `vN.X`
  shipped (e.g. polish, bug fixes, scope cuts).

Two-layer notation separates **external version** (what consumers see) from
**internal phasing** (how the team slices work). Letters signal *un-promised* —
nobody mistakes `v1.B` for a SemVer minor release.

**Always use this numbering when planning or shipping work on this project.**
Specifically:

- Every entry in `docs/prd.md`'s phases table uses `vN.X` (or `vN.X.Y`).
- Every commit message that ships a phase mentions its version (e.g.
  `v1.B — auth flow`).
- Every entry in `docs/Prompts.md` references the version of the work it
  describes when relevant.

Don't introduce a parallel scheme (no `0.1.0` / `Sprint 3` / etc.). When in
doubt, the canonical statement is `sites/portfolio/AI_AGENTS.md`.

Track this project's progress in `docs/prd.md` against this taxonomy. v0.A is
the bootstrap (this scaffold); v1.A is the first real shipped capability.

## Conventions

- Stack: astro
- **Package manager: pnpm only.** No `bun.lockb`, no `package-lock.json`, no `yarn.lock` — they cause CF Pages to pick the wrong manager and break the build. The `pnpm-lock.yaml` is the only lockfile that should ever be committed.
- Build path: this project's `Makefile` → `../Makefile` → `~/work/projects/builder/`
- Cloudflare deploy constraints: Vite ≥ 6, frozen-lockfile install, no `_redirects` SPA fallback (handled by `wrangler.jsonc`'s `not_found_handling` instead).
- **Versioning**: two-level `vN` / `vN.X` — see Versioning section above and `sites/portfolio/AI_AGENTS.md` for the canonical statement.

## Out of scope / don't touch

- *(leave blank — fill in when something is)*
