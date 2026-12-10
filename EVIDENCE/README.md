# Evidence — what was run, and what came back

All commands were run from `/home/opforever/fbisefold` on 2026-12-10 against
<https://fbisefold.vercel.app>. Nothing was written to the site.

| file | what it is |
|---|---|
| `probes.txt` | HTTP methods, CORS headers, security-header presence, http→https, source maps, `/_next/image`, server-action probe |
| `probes2.txt` | rate-limit / burst tests, auth-endpoint probes, Vercel internals |
| `vercel-challenge-page.html` | the "Vercel Security Checkpoint" page the site served after the burst (HTTP 403, `x-vercel-mitigated: challenge`, `retry-after: 30`) |
| `fetch-download-log.txt` | the mirror run: 446 pages, 0 failures |
| `fetch-results.json` | per-URL result and byte count for every one of the 446 fetches |
| `export-run-log.txt` | the export run: per-unit figure counts, per-subject paper question counts, MCQ counts |
| `site-urls.txt` | the 446 URLs taken from the site's own `sitemap.xml` |
| `sitemap.xml`, `robots.txt` | copied as served |

## The two data endpoints that make the whole library copyable

```bash
curl -sS https://fbisefold.vercel.app/sitemap.xml        # 446 URLs, 85 KB
curl -sS https://fbisefold.vercel.app/search-index.json  # 31,191 entries, 4.8 MB
curl -sS https://fbisefold.vercel.app/mcq/physics-11.json # 815 MCQs + keys, 710 KB
```

No key, no cookie, no login. `Access-Control-Allow-Origin: *` on all three.

## Burst test, exactly as measured

```
60 requests, 10 in parallel, to /biology-11/unit-1-cell-and-sub-cellular-organelles
  42 × HTTP 200, then 18 × HTTP 403, finished in 20.9 s
immediately after, every request (including /):
  HTTP/2 403 · retry-after: 30 · x-vercel-mitigated: challenge
  block lasted ≈30 minutes; cleared on its own
patience check: 446 pages, 440 MB, 6 workers → ≈9.5 minutes, never tripped
                8 requests 1.2 s apart afterwards → 8 × HTTP 200
```
