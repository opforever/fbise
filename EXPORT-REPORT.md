# fbisefold.vercel.app — test results and full export

Tested and exported on 2026-12-10 from this machine (`/home/opforever/fbisefold`).
Everything below is measured, not assumed; the raw evidence is in `EVIDENCE/`.

---

## 1. What the site actually is

FBISE Fold is a **static website** built with Next.js (App Router, Turbopack) and hosted on Vercel.
There is **no server of its own**: no database, no login, no user accounts, no write API.
Every page is pre-rendered HTML that Vercel serves from its CDN, plus 11 static JSON files that hold
the MCQ banks.

That single fact decides the whole security question: **there is nothing to log into, so nothing is
behind a login.** Everything a visitor can read, a script can read.

---

## 2. Endpoint inventory (everything the site answers)

| endpoint | what it gives | login needed? |
|---|---|---|
| `/` | home page, list of all subjects | no |
| `/<subject>` e.g. `/physics-11` | subject page: unit list, question counts | no |
| `/<subject>/<unit>` e.g. `/biology-11/unit-1-cell-and-sub-cellular-organelles` | the full unit notes, every diagram, every exercise question with its answer, every past-paper question with its solution (~1–2 MB of HTML each) | no |
| `/<subject>/papers` | the whole solved 2025 + 2026 paper set for that subject | no |
| `/<subject>/mcqs` | the MCQ practice page (questions load from the JSON below) | no |
| `/mcq/<subject>.json` | **the entire MCQ bank**: question, 4 options, correct answer, explanation, "common trap" note — ~700 KB per subject | no |
| `/search-index.json` | **a complete index of the whole site**: 31,191 entries — 392 unit titles, 5,619 topic titles, 8,382 key terms *with their definitions*, 1,540 formulas, 12,130 exercise questions and 3,128 past-paper questions, each tagged with its subject and unit | no |
| `/sw.js` | a service worker: network-first for pages, cache-first for `/_next/static/` and fonts. It **caches every same-origin GET into the visitor's browser Cache Storage**, including `/mcq/*.json` and `/search-index.json` | no |
| `/practice`, `/search`, `/saved`, `/settings`, `/feedback` | app pages (search, practice runner, settings) — not in the sitemap, but reachable | no |
| `/_next/static/chunks/*.js` `.css` | the app's code and stylesheet | no |
| `/sitemap.xml` | **446 URLs — a ready-made list of the whole site** | no |
| `/robots.txt` | `Allow: /`, only `/fit-mcq/` disallowed (and that path 404s) | no |
| `/manifest.webmanifest`, icons | PWA metadata | no |

**Not present** (all returned 404 or 405):

* `/api/*` — no API routes at all (`/api`, `/api/notes`, `/api/export`, `/api/search`, `/api/auth`, `/api/user` → 404)
* no admin, no login, no dashboard, no signup
* no server actions (POST → 405)
* `/.env`, `/config.json`, `/next.config.js`, `/package.json` → 404 (nothing leaked)
* `*.js.map` source maps → **403** (correctly blocked)
* `/_next/image` refuses external URLs → 403 (no open image proxy)

**HTTP methods**: `GET`, `HEAD`, `OPTIONS` answer. `POST`, `PUT`, `PATCH`, `DELETE`, `TRACE` → **405**.
So there is no write path at all from outside.

---

## 3. Security findings

Ordered by what I would fix first. Nothing here is a catastrophe — it is a
content site — but the first two are the ones that decide whether the notes are
copyable.

| # | severity | finding | why it matters | fix |
|---|---|---|---|---|
| 1 | **Medium** | No application-level protection on the content: no login, no signed URLs, no per-user tokens, no rate limit of its own. The sitemap hands out every URL. | Anyone who can type `curl` can take the whole site. This export is the proof. | Only needed if the notes are meant to be paid/private — then the content has to move behind an account (see §6). |
| 2 | **Medium** | `robots.txt` is `Allow: /` — it invites search engines into the notes, and there is no crawl restriction on `/mcq/`. | Being indexed is fine for marketing, but it also means every scraper starts with a full map. | Disallow `/mcq/` if the question banks are meant to be site-only. |
| 3 | **Medium** | **Missing security headers.** Only `Strict-Transport-Security` is set. No `Content-Security-Policy`, no `X-Frame-Options` / `frame-ancestors`, no `X-Content-Type-Options`, no `Referrer-Policy`, no `Permissions-Policy`. | The site can be embedded in someone else's page (clickjacking) and there is no policy limiting where scripts may load from. Low impact today (no forms, no logins), free to fix. | Add the five headers in `next.config.js` / `vercel.json`. |
| 4 | **Low** | `Access-Control-Allow-Origin: *` on **every** response, including `/mcq/*.json`. | Any website a visitor opens can silently pull the JSON banks out of their browser and re-publish them. | Send `Access-Control-Allow-Origin: https://fbisefold.vercel.app` instead of `*`. |
| 5 | **Low** | `Cache-Control: public, max-age=0, must-revalidate` on pages, `max-age=3600` on the JSON. | Public CDN caching means one request serves many people — cheap to run, but also friendly to scrapers. | Leave it; just know it. |
| 6 | **Info (good)** | `http://` → `https://` 308 redirect, HSTS with `preload`, source maps 403, no secrets in the JS bundle (no Firebase/Supabase/service keys found), `.env` not exposed. | Nothing to do. | — |

---

## 4. Mass export protection — the real answer

**There is no protection the site controls.** There is no rate limit, no quota, no
download gate, no watermark, no account — because there is no backend to enforce one.
The only thing standing between a scraper and the notes is **Vercel's automatic
edge bot protection (Security Checkpoint)**, which fires on *bursts*, not on volume.

Two things about the site make copying even easier than the sitemap alone suggests:

* **`/sitemap.xml` hands out all 446 URLs** to anyone who asks.
* **`/search-index.json` hands out the shape of the whole library in one 4.8 MB file** —
  every unit, topic, key term with its definition, formula and question title, in all
  21 subjects. A scraper does not even need to crawl to know what exists.
* **`/sw.js` (the service worker) keeps a durable copy on every visitor's device.** It is a
  normal offline cache — network-first for pages, cache-first for the hashed build files — but it
  stores *every same-origin GET that succeeds*, which includes `/mcq/*.json` and
  `/search-index.json`. Any script running on the page (or anyone with devtools) can then read the
  whole library back out of `caches.open('fold-next-2')`. Not a bug, but it is another reason the
  content cannot be called "protected".

Measured, with the raw output in `EVIDENCE/probes2.txt`:

* Burst of **60 requests, 10 at a time, to one notes page**:
  **42 × HTTP 200, then 18 × HTTP 403**, finished in 20.9 s.
* Immediately afterwards **every** request — even the home page — came back
  `403` with the headers
  `x-vercel-mitigated: challenge` and `retry-after: 30`, serving a
  "Vercel Security Checkpoint" page (`EVIDENCE/vercel-challenge-page.html`).
  That page needs JavaScript to clear, so a scraper using `curl` stays blocked.
* The block lasted **≈30 minutes** — during that window the site was unreachable
  for this machine's IP (also from a real browser, which is how it looked to a
  visitor).
* **But it does not limit patient copying.** All **446 pages, 440 MB of HTML**,
  came down in **≈9.5 minutes** with 6 workers and never tripped it
  (`EVIDENCE/fetch-download-log.txt`, `EVIDENCE/fetch-results.json` — 446 ok, 0 failed).
  Afterwards, 8 requests spaced 1.2 s apart returned **8 × 200**.

So: the checkpoint stops a *hammer*, not a *thief*. A patient copy — which is what
this export is — is always possible, and the site cannot tell a scraper from a
student reading twelve units.

---

## 5. What was exported (all of it, structure kept)

| folder | contents | numbers |
|---|---|---|
| `notes/<subject>/<unit>.md` | every unit's notes: headings, definitions, tables, worked examples, exam tips, all exercises with answers, all past-paper questions with solutions, figures in place | **392 files**, ≈34.5 M characters |
| `notes/<subject>/images/` | every diagram pulled out of the pages as a standalone file | **3,434 figures in the notes** (SVG + PNG) |
| `notes/<subject>/_ALL-<subject>.md` | the whole subject in one file | 21 files |
| `notes/<subject>/_INDEX.md` | the unit list with diagram counts | 21 files |
| `papers/<subject>/papers.md` | every 2025/2026 FBISE paper question, solved, grouped by Set B / Set D | **21 files, 3,128 questions** |
| `mcqs/<subject>.json` | the raw question bank exactly as the site serves it | **11 banks**, ~5 MB |
| `mcqs/<subject>.md` | the same bank readable: question, options, **correct answer marked**, explanation, common trap | **7,880 practice MCQs + 182 scenario sets (728 scenario questions)** |
| `search/search-index.json` | the site's own search index, copied verbatim | **4.8 MB, 31,191 entries** |
| `search/topic-map.md` | that index turned into a readable map: every unit, topic, key term with its definition, and formula, subject by subject | 1.3 MB |
| `images-shared/mol/` | every molecule the site draws in JavaScript, rendered from its SMILES | **558 PNG** |
| `images-shared/chart/` | every deferred chart, re-drawn from the site's own chart data | **1,436 PNG** |
| `site-mirror/` | a complete offline copy of the website — open `site-mirror/index.html` and browse it offline | **451 pages**, 181 MB |
| `EVIDENCE/` | the raw probe output, download log, sitemap, robots.txt, the Vercel challenge page, and a README tying it together | |

**Total: 8,406 files, 496 MB**, plus `export/FBISE-Fold-Full-Export.zip` (237 MB).

Notes on fidelity: the diagrams were inline SVG in the pages, so they are exported
losslessly as `.svg` and also rendered to 1200 px `.png` on white for Word/slides/printing.
Maths is exported as its printed text with `^{}` / `_{}` for powers and subscripts, and
formula sheets keep the site's own LaTeX. All 4,770 image links in the Markdown were
checked against the files on disk: **0 broken**.

The three units the site itself marks as incomplete (`chemistry-12` units 9 and 10,
`maths-12` unit 8) carry the site's own "Partial" warning at the top of their file, so
nobody mistakes them for finished chapters.

Two content types needed their own handling and are now exported in full:

* **Quran verses** (`<figure class="ayah">` on the `tarjuma-*` subjects). The Arabic sits in a
  `div.ayah-ar`, not a `<p>`, so a generic figure rule silently skipped it. All **26/26** verses
  on a checked unit now appear, each labelled with its surah and ayah (`Surah Al-Hashr 59:2`)
  followed by the translation.
* **Code samples** (`<figure class="code"><pre>` on `cs-12` and `english-12`). These now come out
  as fenced code blocks with the language tag — **248 code figures → 248 fenced blocks** on the
  checked unit.

### Content the site draws with JavaScript

Three kinds of content never exist in the HTML, so no plain downloader gets them:

| on the page | size | how it was recovered |
|---|---|---|
| `<figure class="mol"><div data-smiles="NCC(=O)O">` — structures drawn in the browser | 1,503 figures, **558 unique** | rendered with RDKit straight from the SMILES the page carries |
| `<figure class="graph-lazy" data-g="{…items…}">` — charts drawn on demand | 1,664 figures, **1,444 unique** | re-drawn with matplotlib from the site's own chart spec (functions, segments, vectors, areas, annotations) — 1,436 of 1,444 (the other 8 keep their raw data in the file) |
| `<figure class="verse">` — poem lines with a parallel English line | 1,038 figures | Urdu line, then the English in parentheses |

All three are in `images-shared/` and referenced from every note that used them; the offline
`site-mirror` also has them injected into the pages, so the offline copy shows the molecules and
charts the way the live site does.

Every figure also carries the site's own description of itself: the page's `aria-label`
("P nucleus, Q smooth ER, R and S rough ER") is kept as the image's alt text in the markdown and
as a `<desc>` element inside the `.svg` file, so the diagrams stay text-searchable.

## 5b. How completeness was verified

Nothing was assumed; these checks are re-runnable (`tools/check_*.py`, `tools/paced_check.py`):

| check | result |
|---|---|
| local pages that are really error/challenge/404 pages instead of content | **0 of 451** |
| every sitemap URL present in the archive and in the mirror | **451 / 451** |
| per-subject unit files vs unit URLs (21 subjects) | **392 / 392**, every subject has its `_ALL` file |
| sentences from each page found in the exported markdown | **252,435 / 252,435 — 100.0% on all 413 pages** (min = median = mean = 100.0) |
| figures: inline-SVG tokens created vs surviving into the markdown | **0 dropped, 0 pages** |
| raw-LaTeX spans (`<span class="tx">`) vs `$…$` in the markdown | present (count differs only because long `\begin{aligned}` blocks and figure-embedded LaTeX are not `$…$` spans) |
| MCQ banks: local file vs live `Content-Length` | **11 / 11 identical** |
| 10 subjects with no MCQ bank | confirmed **404** live, not a failed download |
| `/search-index.json`, `/sitemap.xml`, `/sw.js` sizes vs live | identical |
| 22 random pages: archive size vs live `Content-Length` | **22 / 22 identical** |
| image links in markdown → files on disk | **13,504 / 13,504** |
| empty or truncated markdown files | **0** |

---

## 6. If the notes are meant to be protected

In plain terms, in the order that actually changes anything:

1. **Vercel Firewall → add a rate-limit rule** (e.g. 100 requests a minute per IP, action *Challenge*).
   This does not stop a slow scraper, it only stops the fast ones.
2. **Turn on "Bot Protection: Challenge"** for the whole project. Same limitation.
3. **Disallow `/mcq/` in robots.txt** and add the five missing security headers.
   Cheap, and closes finding 2 and 3.
4. **If the notes must genuinely not be copyable, they have to stop being static.**
   Today the browser receives the entire text of a unit in one HTML file — whatever the
   page hides is already on the visitor's machine. The only real fix is to put the notes
   behind a login and send them a piece at a time (or as images), which means a backend,
   a database and accounts. That is a product change, not a setting.
5. **Cheap deterrents that keep the site public:** watermark the diagrams with the site
   name, keep the "© / not affiliated" footer, and publish a short terms-of-use line.
   They change the legal position, not the technical one.

Nothing in this test changed the site: no writes were attempted beyond the method probe
(`POST`/`PUT`/`PATCH`/`DELETE`, all refused with 405), no settings were touched, and no
account was used.
