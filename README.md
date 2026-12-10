# FBISE Fold — complete offline export

Source: <https://fbisefold.vercel.app> · exported 2026-12-10

Everything the site serves to a visitor, copied into files you own:
notes, solved past-paper questions, the whole MCQ bank, and every diagram
as a standalone image. **392** unit note files,
**3,128** solved paper questions, **7,880**
practice MCQs — 3,600 diagrams extracted as SVG (and PNG).

## What is in here

| folder | what it holds |
|---|---|
| `notes/<subject>/` | one Markdown file per unit, full structure: headings, definitions, tables, worked examples, exam tips, every exercise question with its answer, and figures |
| `notes/<subject>/images/` | every diagram in that subject as a standalone `.svg` **and** `.png` |
| `notes/<subject>/_ALL-<subject>.md` | the whole subject in a single file |
| `notes/<subject>/_INDEX.md` | the subject's unit list |
| `papers/<subject>/papers.md` | every 2025/2026 FBISE past-paper question, solved, grouped by paper set |
| `papers/<subject>/images/` | diagrams used in the answers |
| `images-shared/mol/` | every molecule the site draws with JavaScript, rendered to PNG from its SMILES (`data-smiles`) — 558 structures |
| `images-shared/chart/` | every deferred chart the site draws with JavaScript, re-rendered to PNG from its own chart data (`data-g`) — 1436 charts |
| `mcqs/<subject>.json` | the raw question bank exactly as the site serves it |
| `mcqs/<subject>.md` | the same bank in readable form: question, options, correct answer, explanation, common trap |
| `search/` | the site's own search index (`search-index.json`, 31,191 entries) plus `topic-map.md`: every unit, topic, key term (with its definition) and formula in all 21 subjects |
| `site-mirror/` | a full offline copy of the website — open `site-mirror/index.html` in a browser and browse it like the real site. The **class 10/11/12 buttons, the sidebar and every internal link work offline**; the search box, practice runner and settings are JavaScript features and need the live site |
| `EVIDENCE/` | the security probes and download logs this export was verified with |
| `EXPORT-REPORT.md` | **read this first** — what the site exposes, its security findings, the mass-export test results, and how to lock it down if you want |

## Subjects covered (21)

`biology-11`, `biology-12`, `chemistry-11`, `chemistry-12`, `cs-12`, `english-10`, `english-11`, `english-12`, `maths-10`, `maths-11`, `maths-12`, `pakstudies-12`, `physics-10`, `physics-11`, `physics-12`, `tarjuma-10`, `tarjuma-11`, `tarjuma-12`, `urdu-10`, `urdu-11`, `urdu-12`

## How to read it

* Any `.md` viewer works (VS Code, Obsidian, Typora). Images resolve from the
  `images/` folder next to each file, so keep the folder structure.
* Diagrams come in both formats: `.svg` is lossless and tiny (good for the web and
  for editing), `.png` is 1200 px wide on white (good for Word, slides, printing).
* The `site-mirror` folder is the fastest way to *read* the notes: no internet needed,
  every page looks like the real site, all links work locally.
* Maths is exported as its printed text, with `^{}` for powers and `_{}` for
  subscripts — e.g. `10^{-6}`, `COOCH_{3}`. Formula sheets keep the original
  LaTeX (they are printed as `$…$`).

## Re-running the export

```bash
python3 tools/fetch_all.py     # mirror every sitemap URL into recon/pages/
.venv/bin/python tools/run_export.py   # build notes/, papers/, mcqs/
.venv/bin/python tools/mirror.py       # build site-mirror/
.venv/bin/python tools/finalize.py     # manifest, README, zips
```

## Attribution

The text, questions and diagrams are FBISE Fold's work
(<https://fbisefold.vercel.app>, © FBISE Fold). This is a private copy of the
public site, made at the owner's request.
