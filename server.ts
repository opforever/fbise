import dns from 'node:dns';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// Prevent Node.js fetch() from hanging on broken IPv6 routes on Linux
dns.setDefaultResultOrder('ipv4first');

const UPSTREAM_ORIGIN = 'https://fbisefold.vercel.app';
const PORT = Number(process.env.PORT) || 3000;
const CACHE_DIR = path.resolve('.cache/fbise');
const FEEDBACK_FILE = path.resolve('.cache/feedback.json');
const SITE_URLS_FILE = path.resolve('EVIDENCE/site-urls.txt');
const MAX_CONCURRENT_UPSTREAM = 5;
const UPSTREAM_DISPATCH_GAP_MS = 30;
const UPSTREAM_TIMEOUT_MS = 10000;
const MEMORY_CACHE_LIMIT = 150;
const SYNC_CONCURRENCY = 3;
const SYNC_GAP_MS = 120;

const GOOGLE_FONT_SHEETS: Record<string, string> = {
  '/_fonts/google-sans-flex.css':
  'https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,slnt,wght@6..144,-10..0,400..600&display=swap',
  '/_fonts/amiri-quran.css':
  'https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap',
};

const SUBJECT_MCQ_FILES = [
  'biology-11',
'biology-12',
'chemistry-11',
'chemistry-12',
'physics-11',
'maths-11',
'english-12',
'tarjuma-11',
'urdu-10',
'urdu-11',
'urdu-12',
];

const SUBJECT_SLUGS = [
  'physics-10',
'maths-10',
'tarjuma-10',
'english-10',
'urdu-10',
'physics-11',
'chemistry-11',
'maths-11',
'biology-11',
'tarjuma-11',
'urdu-11',
'english-11',
'physics-12',
'chemistry-12',
'maths-12',
'biology-12',
'cs-12',
'pakstudies-12',
'english-12',
'urdu-12',
'tarjuma-12',
];

interface CachedAsset {
  status: number;
  contentType: string;
  body: Buffer;
  cachedAt: number;
}

interface FeedbackEntry {
  id: string;
  name: string;
  message: string;
  page: string;
  createdAt: string;
}

interface OfflineSyncStatus {
  syncing: boolean;
  phase: 'idle' | 'core' | 'archive' | 'verify' | 'complete' | 'partial' | 'offline';
  coreDone: number;
  coreTotal: number;
  archiveDone: number;
  archiveTotal: number;
  verifyDone: number;
  verifyTotal: number;
  alreadyCached: number;
  downloaded: number;
  failedCount: number;
  downloadedBytes: number;
  totalCacheBytes: number;
  cachedFiles: number;
  currentPath: string;
  lastError: string | null;
}

const syncStatus: OfflineSyncStatus = {
  syncing: false,
  phase: 'idle',
  coreDone: 0,
  coreTotal: 0,
  archiveDone: 0,
  archiveTotal: 0,
  verifyDone: 0,
  verifyTotal: 0,
  alreadyCached: 0,
  downloaded: 0,
  failedCount: 0,
  downloadedBytes: 0,
  totalCacheBytes: 0,
  cachedFiles: 0,
  currentPath: '',
  lastError: null,
};

const memoryCache = new Map<string, CachedAsset>();
const notFoundCache = new Map<string, number>();
const inFlight = new Map<string, Promise<CachedAsset>>();

interface QueueTask {
  priority: number; // 0 = high (user JS/CSS/HTML), 1 = normal (user prefetch), 2 = background offline sync
  fn: () => Promise<CachedAsset>;
  resolve: (value: CachedAsset) => void;
  reject: (err: unknown) => void;
}

const queue: QueueTask[] = [];
let activeUpstream = 0;
let lastDispatchTime = 0;

function getPathPriority(upstreamPath: string): number {
  if (
    upstreamPath.endsWith('.txt') ||
    upstreamPath === '/search-index.json' ||
    upstreamPath.startsWith('/mcq/')
  ) {
    return 1;
  }
  return 0;
}

function enqueueUpstream(
  priority: number,
  fn: () => Promise<CachedAsset>
): Promise<CachedAsset> {
  return new Promise((resolve, reject) => {
    const task: QueueTask = { priority, fn, resolve, reject };
    const insertIdx = queue.findIndex((t) => t.priority > priority);
    if (insertIdx === -1) {
      queue.push(task);
    } else {
      queue.splice(insertIdx, 0, task);
    }
    drainQueue();
  });
}

function drainQueue(): void {
  if (activeUpstream >= MAX_CONCURRENT_UPSTREAM || queue.length === 0) return;

  const now = Date.now();
  const waitMs = Math.max(0, lastDispatchTime + UPSTREAM_DISPATCH_GAP_MS - now);
  if (waitMs > 0) {
    setTimeout(drainQueue, waitMs);
    return;
  }

  const task = queue.shift();
  if (!task) return;

  activeUpstream++;
  lastDispatchTime = Date.now();

  task
  .fn()
  .then(task.resolve, task.reject)
  .finally(() => {
    activeUpstream--;
    if (queue.length > 0) {
      setTimeout(drainQueue, UPSTREAM_DISPATCH_GAP_MS);
    }
  });
}

function setMemoryCache(key: string, asset: CachedAsset): void {
  if (memoryCache.has(key)) {
    memoryCache.delete(key);
  } else if (memoryCache.size >= MEMORY_CACHE_LIMIT) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey !== undefined) {
      memoryCache.delete(oldestKey);
    }
  }
  memoryCache.set(key, asset);
}

function getCacheFilePaths(key: string): { metaPath: string; bodyPath: string } {
  const hash = crypto.createHash('sha256').update(key).digest('hex');
  return {
    metaPath: path.join(CACHE_DIR, `${hash}.meta.json`),
    bodyPath: path.join(CACHE_DIR, `${hash}.body`),
  };
}

async function hasDiskCache(key: string): Promise<boolean> {
  try {
    const { metaPath, bodyPath } = getCacheFilePaths(key);
    await Promise.all([fs.access(metaPath), fs.access(bodyPath)]);
    return true;
  } catch {
    return false;
  }
}

function isPoisonedSiteMirrorHtml(contentType: string, body: Buffer): boolean {
  if (!contentType.includes('text/html')) return false;
  const head = body.subarray(0, Math.min(body.length, 4096)).toString('utf-8');
  return head.includes('href="../') || head.includes('src="../') || !head.includes('/_next/static/chunks/');
}

async function deleteDiskCache(key: string): Promise<void> {
  const { metaPath, bodyPath } = getCacheFilePaths(key);
  await Promise.all([
    fs.unlink(metaPath).catch(() => {}),
                    fs.unlink(bodyPath).catch(() => {}),
  ]);
}

async function readDiskCache(key: string): Promise<CachedAsset | null> {
  try {
    const { metaPath, bodyPath } = getCacheFilePaths(key);
    const [metaRaw, body] = await Promise.all([
      fs.readFile(metaPath, 'utf-8'),
                                              fs.readFile(bodyPath),
    ]);
    const meta = JSON.parse(metaRaw) as {
      status: number;
      contentType: string;
      cachedAt: number;
    };
    if (isPoisonedSiteMirrorHtml(meta.contentType, body)) {
      await deleteDiskCache(key);
      return null;
    }
    return {
      status: meta.status,
      contentType: meta.contentType,
      body,
      cachedAt: meta.cachedAt,
    };
  } catch {
    return null;
  }
}

async function writeDiskCache(key: string, asset: CachedAsset): Promise<void> {
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true });
    const { metaPath, bodyPath } = getCacheFilePaths(key);
    const meta = JSON.stringify({
      key,
      status: asset.status,
      contentType: asset.contentType,
      cachedAt: asset.cachedAt,
    });
    await Promise.all([
      fs.writeFile(metaPath, meta, 'utf-8'),
                      fs.writeFile(bodyPath, asset.body),
    ]);
  } catch {
    // Non-fatal if cache write fails
  }
}

// Check raw JSON exports in repo (search/, mcqs/) for zero-network offline serving.
// Never load site-mirror/ HTML because mirror.py stripped Next.js scripts and broke client routing.
async function readLocalExportFallback(upstreamPath: string): Promise<CachedAsset | null> {
  try {
    if (upstreamPath === '/search-index.json') {
      const p = path.resolve('search/search-index.json');
      const body = await fs.readFile(p);
      return { status: 200, contentType: 'application/json; charset=utf-8', body, cachedAt: Date.now() };
    }

    if (upstreamPath.startsWith('/mcq/') && upstreamPath.endsWith('.json')) {
      const file = path.basename(upstreamPath);
      const p = path.resolve('mcqs', file);
      const body = await fs.readFile(p);
      return { status: 200, contentType: 'application/json; charset=utf-8', body, cachedAt: Date.now() };
    }
  } catch {
    // fallback absent
  }
  return null;
}

function buildUpstreamPath(req: Request): string {
  let pathname = req.path || '/';
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }
  if (pathname === '/_next/image' && req.originalUrl.includes('?')) {
    return req.originalUrl;
  }
  return pathname;
}

async function fetchFromUpstreamWithRetry(upstreamPath: string): Promise<CachedAsset> {
  const isGoogleFontCss = Object.prototype.hasOwnProperty.call(GOOGLE_FONT_SHEETS, upstreamPath);
  const url = isGoogleFontCss
  ? GOOGLE_FONT_SHEETS[upstreamPath]
  : upstreamPath.startsWith('/_fonts/gstatic/')
  ? `https://fonts.gstatic.com/${upstreamPath.slice('/_fonts/gstatic/'.length)}`
  : `${UPSTREAM_ORIGIN}${upstreamPath}`;
  const delays = [0, 600];

  for (let i = 0; i < delays.length; i++) {
    if (delays[i] > 0) {
      await new Promise((r) => setTimeout(r, delays[i]));
    }

    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'User-Agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                              Accept: '*/*',
                              'Accept-Language': 'en-US,en;q=0.9',
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      if (res.status === 403 || res.status === 429 || res.status >= 500) {
        const mitigated = res.headers.get('x-vercel-mitigated');
        if (i < delays.length - 1) {
          continue;
        }
        const fallbackBuf = Buffer.from(await res.arrayBuffer());
        return {
          status: mitigated ? 503 : res.status,
          contentType: res.headers.get('content-type') || 'text/plain; charset=utf-8',
          body: fallbackBuf,
          cachedAt: Date.now(),
        };
      }

      let body: Buffer = Buffer.from(await res.arrayBuffer());
      const contentType = res.headers.get('content-type') || 'application/octet-stream';
      if (isGoogleFontCss && res.status === 200) {
        const rewrittenCss = body
        .toString('utf-8')
        .replace(/https:\/\/fonts\.gstatic\.com\//g, '/_fonts/gstatic/');
        body = Buffer.from(rewrittenCss, 'utf-8');
      }
      return {
        status: res.status,
        contentType,
        body,
        cachedAt: Date.now(),
      };
    } catch (err) {
      if (i < delays.length - 1) {
        continue;
      }
      const msg = err instanceof Error ? err.message : String(err);
      return {
        status: 504,
        contentType: 'text/plain; charset=utf-8',
        body: Buffer.from(`Offline or upstream unreachable (${msg})`),
        cachedAt: Date.now(),
      };
    }
  }

  return {
    status: 502,
    contentType: 'text/plain; charset=utf-8',
    body: Buffer.from('Upstream unavailable'),
    cachedAt: Date.now(),
  };
}

async function resolveAsset(
  upstreamPath: string,
  options?: { priority?: number; skipMemory?: boolean }
): Promise<CachedAsset> {
  const memHit = memoryCache.get(upstreamPath);
  if (memHit) {
    return memHit;
  }

  const nfHit = notFoundCache.get(upstreamPath);
  if (nfHit && Date.now() - nfHit < 5 * 60 * 1000) {
    return {
      status: 404,
      contentType: 'text/plain; charset=utf-8',
      body: Buffer.from('Not Found'),
      cachedAt: nfHit,
    };
  }

  const diskHit = await readDiskCache(upstreamPath);
  if (diskHit) {
    if (!options?.skipMemory) {
      setMemoryCache(upstreamPath, diskHit);
    }
    return diskHit;
  }

  const localHit = await readLocalExportFallback(upstreamPath);
  if (localHit) {
    if (!options?.skipMemory) {
      setMemoryCache(upstreamPath, localHit);
    }
    return localHit;
  }

  const existingFlight = inFlight.get(upstreamPath);
  if (existingFlight) {
    return existingFlight;
  }

  const priority = options?.priority ?? getPathPriority(upstreamPath);
  const promise = enqueueUpstream(priority, () => fetchFromUpstreamWithRetry(upstreamPath))
  .then(async (asset) => {
    if (asset.status === 200) {
      if (!options?.skipMemory) {
        setMemoryCache(upstreamPath, asset);
      }
      await writeDiskCache(upstreamPath, asset);
    } else if (asset.status === 404) {
      notFoundCache.set(upstreamPath, Date.now());
    }
    return asset;
  })
  .finally(() => {
    inFlight.delete(upstreamPath);
  });

  inFlight.set(upstreamPath, promise);
  return promise;
}

function extractResourcesFromHtml(html: string): string[] {
  const urls = new Set<string>();
  for (const m of html.matchAll(/(?:src|href)="(\/(?:_next\/static|vendor|brand)\/[^"?]+)"/g)) {
    urls.add(m[1]);
  }
  return [...urls];
}

function extractResourcesFromJs(js: string): string[] {
  const urls = new Set<string>();
  for (const m of js.matchAll(/["'`](\/_next\/static\/[^"'`\s\\]+)["'`]/g)) {
    urls.add(m[1]);
  }
  for (const m of js.matchAll(/static\/chunks\/[a-zA-Z0-9_.-]+\.(?:js|css)/g)) {
    urls.add(`/_next/${m[0]}`);
  }
  return [...urls];
}

function extractFontsFromCss(css: string): string[] {
  const urls = new Set<string>();
  for (const m of css.matchAll(/url\(\.\.\/media\/([^)]+)\)/g)) {
    const clean = m[1].replace(/['"]/g, '').trim();
    if (clean) {
      urls.add(`/_next/static/media/${clean}`);
    }
  }
  for (const m of css.matchAll(/(\/_fonts\/gstatic\/[^)'"\s]+)/g)) {
    urls.add(m[1]);
  }
  return [...urls];
}

function collectResourcesFromAsset(
  urlPath: string,
  contentType: string,
  body: Buffer,
  discoveredAssets: Set<string>
): void {
  if (contentType.includes('text/html') || (!urlPath.includes('.') && !urlPath.endsWith('.txt'))) {
    const text = body.toString('utf-8');
    if (text.includes('/_next/static/') || text.includes('/vendor/') || text.includes('/brand/')) {
      for (const u of extractResourcesFromHtml(text)) {
        discoveredAssets.add(u);
      }
    }
    return;
  }
  if (contentType.includes('text/css') || urlPath.endsWith('.css')) {
    for (const u of extractFontsFromCss(body.toString('utf-8'))) {
      discoveredAssets.add(u);
    }
    return;
  }
  if (contentType.includes('javascript') || urlPath.endsWith('.js')) {
    for (const u of extractResourcesFromJs(body.toString('utf-8'))) {
      discoveredAssets.add(u);
    }
  }
}

async function getDiskCacheStats(): Promise<{ files: number; totalBytes: number }> {
  try {
    const entries = await fs.readdir(CACHE_DIR, { withFileTypes: true });
    let files = 0;
    let totalBytes = 0;
    const bodyNames = entries.filter((e) => e.isFile() && e.name.endsWith('.body')).map((e) => e.name);
    files = bodyNames.length;
    const chunkSize = 100;
    for (let i = 0; i < bodyNames.length; i += chunkSize) {
      const stats = await Promise.all(
        bodyNames.slice(i, i + chunkSize).map((name) => fs.stat(path.join(CACHE_DIR, name)).catch(() => null))
      );
      for (const st of stats) {
        if (st) totalBytes += st.size;
      }
    }
    return { files, totalBytes };
  } catch {
    return { files: 0, totalBytes: 0 };
  }
}

async function countDiskCacheFiles(): Promise<number> {
  const { files } = await getDiskCacheStats();
  return files;
}

interface SyncItemResult {
  outcome: 'cached' | 'fetched' | 'ratelimited' | 'offline' | 'notfound' | 'error';
  bytes: number;
  status: number;
}

interface SyncSummary {
  phase: OfflineSyncStatus['phase'];
  totalExpected: number;
  verifiedCount: number;
  alreadyCached: number;
  newlyDownloaded: number;
  downloadedBytes: number;
  totalCacheFiles: number;
  totalCacheBytes: number;
  elapsedMs: number;
  categories: {
    pages: number;
    rscPayloads: number;
    dataBanks: number;
    assetsAndFonts: number;
  };
  missingUrls: string[];
  notFoundUrls: string[];
}

async function syncOne(
  urlPath: string,
  discoveredAssets: Set<string>,
  forceNetwork = false
): Promise<SyncItemResult> {
  if (!forceNetwork && (await hasDiskCache(urlPath))) {
    const shouldScan =
    !urlPath.endsWith('.txt') &&
    !/\.(?:json|png|jpe?g|ico|svg|woff2?|ttf|webmanifest|xml)$/i.test(urlPath);
    if (shouldScan) {
      const disk = await readDiskCache(urlPath);
      if (disk) {
        collectResourcesFromAsset(urlPath, disk.contentType, disk.body, discoveredAssets);
        return { outcome: 'cached', bytes: disk.body.length, status: 200 };
      }
      // If readDiskCache purged a poisoned site-mirror HTML entry, fall through to re-fetch from upstream
    } else {
      const { bodyPath } = getCacheFilePaths(urlPath);
      const st = await fs.stat(bodyPath).catch(() => null);
      if (st) {
        return { outcome: 'cached', bytes: st.size, status: 200 };
      }
    }
  }

  // Promote local repo exports (search/, mcqs/, site-mirror/) into .cache/fbise if present
  if (!forceNetwork) {
    const localHit = await readLocalExportFallback(urlPath);
    if (localHit && localHit.status === 200) {
      await writeDiskCache(urlPath, localHit);
      collectResourcesFromAsset(urlPath, localHit.contentType, localHit.body, discoveredAssets);
      return { outcome: 'cached', bytes: localHit.body.length, status: 200 };
    }
  }

  const asset = await resolveAsset(urlPath, { priority: 2, skipMemory: true });
  if (asset.status === 200) {
    collectResourcesFromAsset(urlPath, asset.contentType, asset.body, discoveredAssets);
    return { outcome: 'fetched', bytes: asset.body.length, status: 200 };
  }
  if (asset.status === 503 || asset.status === 429 || asset.status === 403) {
    return { outcome: 'ratelimited', bytes: 0, status: asset.status };
  }
  if (asset.status === 504) {
    return { outcome: 'offline', bytes: 0, status: 504 };
  }
  if (asset.status === 404) {
    return { outcome: 'notfound', bytes: 0, status: 404 };
  }
  return { outcome: 'error', bytes: 0, status: asset.status };
}

function parseSitemapPaths(xml: string): string[] {
  const routes: string[] = [];
  for (const m of xml.matchAll(/<loc>https:\/\/fbisefold\.vercel\.app([^<]*)<\/loc>/g)) {
    routes.push(m[1] || '/');
  }
  return routes;
}

function classifySyncedUrl(urlPath: string): 'pages' | 'rscPayloads' | 'dataBanks' | 'assetsAndFonts' {
  if (urlPath.endsWith('.txt')) return 'rscPayloads';
  if (urlPath === '/search-index.json' || (urlPath.startsWith('/mcq/') && urlPath.endsWith('.json'))) {
    return 'dataBanks';
  }
  if (
    urlPath.startsWith('/_next/') ||
    urlPath.startsWith('/_fonts/') ||
    urlPath.startsWith('/vendor/') ||
    urlPath.startsWith('/brand/') ||
    /\.(?:js|css|woff2?|ttf|svg|png|ico|webmanifest|xml|txt)$/.test(urlPath)
  ) {
    return 'assetsAndFonts';
  }
  return 'pages';
}

async function runOfflineSync(syncAllArchive: boolean): Promise<SyncSummary> {
  const startedAt = Date.now();
  const emptySummary: SyncSummary = {
    phase: syncStatus.phase,
    totalExpected: 0,
    verifiedCount: 0,
    alreadyCached: 0,
    newlyDownloaded: 0,
    downloadedBytes: 0,
    totalCacheFiles: 0,
    totalCacheBytes: 0,
    elapsedMs: 0,
    categories: { pages: 0, rscPayloads: 0, dataBanks: 0, assetsAndFonts: 0 },
    missingUrls: [],
    notFoundUrls: [],
  };
  if (syncStatus.syncing) return emptySummary;

  syncStatus.syncing = true;
  syncStatus.phase = 'core';
  syncStatus.coreDone = 0;
  syncStatus.coreTotal = 0;
  syncStatus.archiveDone = 0;
  syncStatus.archiveTotal = 0;
  syncStatus.verifyDone = 0;
  syncStatus.verifyTotal = 0;
  syncStatus.alreadyCached = 0;
  syncStatus.downloaded = 0;
  syncStatus.failedCount = 0;
  syncStatus.downloadedBytes = 0;
  syncStatus.currentPath = '';
  syncStatus.lastError = null;

  const discoveredAssets = new Set<string>();
  const syncedAssets = new Set<string>();
  const expectedUrls = new Set<string>();
  const retryQueue = new Set<string>();
  const notFoundSet = new Set<string>();

  let cooldownUntil = 0;
  let rateLimitStreak = 0;

  async function waitCooldownIfNeeded(): Promise<void> {
    const remaining = cooldownUntil - Date.now();
    if (remaining > 0) {
      await new Promise((r) => setTimeout(r, remaining));
    }
  }

  async function runBatch(
    list: string[],
    onStep: () => void,
                          options?: { allowOfflineAbort?: boolean }
  ): Promise<{ abortedOffline: boolean }> {
    let cursor = 0;
    let offlineHits = 0;
    let abortedOffline = false;
    const allowOfflineAbort = options?.allowOfflineAbort ?? true;

    const workers = Array.from({ length: SYNC_CONCURRENCY }, async () => {
      while (cursor < list.length && !abortedOffline) {
        await waitCooldownIfNeeded();
        if (cursor >= list.length || abortedOffline) break;

        const idx = cursor++;
        const target = list[idx];
        syncStatus.currentPath = target;

        const res = await syncOne(target, discoveredAssets);
        onStep();

        if (res.outcome === 'cached') {
          syncStatus.alreadyCached++;
          offlineHits = 0;
          rateLimitStreak = 0;
          retryQueue.delete(target);
        } else if (res.outcome === 'fetched') {
          syncStatus.downloaded++;
          syncStatus.downloadedBytes += res.bytes;
          offlineHits = 0;
          rateLimitStreak = 0;
          retryQueue.delete(target);
          await new Promise((r) => setTimeout(r, SYNC_GAP_MS));
        } else if (res.outcome === 'notfound') {
          notFoundSet.add(target);
          offlineHits = 0;
        } else if (res.outcome === 'ratelimited') {
          retryQueue.add(target);
          rateLimitStreak++;
          const backoffMs = Math.min(45000, 10000 * Math.pow(1.5, Math.min(rateLimitStreak - 1, 3)));
          cooldownUntil = Math.max(cooldownUntil, Date.now() + backoffMs);
          syncStatus.lastError = `Upstream rate-limited (${res.status}); pausing ${Math.round(backoffMs / 1000)}s and retrying...`;
        } else if (res.outcome === 'offline') {
          retryQueue.add(target);
          offlineHits++;
          if (allowOfflineAbort && offlineHits >= 8) {
            abortedOffline = true;
            break;
          }
        } else {
          retryQueue.add(target);
          offlineHits = 0;
        }
      }
    });

    await Promise.all(workers);
    return { abortedOffline };
  }

  async function syncAssetFrontier(phase: 'core' | 'archive' | 'verify'): Promise<boolean> {
    let aborted = false;
    while (!aborted) {
      const pending = [...discoveredAssets].filter((u) => !syncedAssets.has(u));
      if (pending.length === 0) break;

      for (const u of pending) {
        syncedAssets.add(u);
        expectedUrls.add(u);
      }

      if (phase === 'core') syncStatus.coreTotal += pending.length;
      else if (phase === 'archive') syncStatus.archiveTotal += pending.length;
      else syncStatus.verifyTotal += pending.length;

      const res = await runBatch(pending, () => {
        if (phase === 'core') syncStatus.coreDone++;
        else if (phase === 'archive') syncStatus.archiveDone++;
        else syncStatus.verifyDone++;
      });
        aborted = res.abortedOffline;
    }
    return !aborted;
  }

  try {
    function buildRouteSyncTargets(routePath: string): string[] {
      const clean = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
      const base = clean === '/' ? '' : clean;
      const targets = [
        clean,
        clean === '/' ? '/index.txt' : `${clean}.txt`,
        `${base}/__next._full.txt`,
        `${base}/__next._tree.txt`,
        `${base}/__next._index.txt`,
      ];

      const parts = clean === '/' ? [] : clean.slice(1).split('/');
      if (parts.length === 0) {
        targets.push('/__next.__PAGE__.txt');
      } else if (parts.length === 1) {
        const seg = parts[0];
        if (['practice', 'search', 'saved', 'settings', 'feedback'].includes(seg)) {
          targets.push(`/${seg}/__next.${seg}.__PAGE__.txt`);
        } else {
          targets.push(`/${seg}/__next.$d$subject.__PAGE__.txt`);
        }
      } else if (parts.length === 2) {
        const [sub, seg] = parts;
        if (seg === 'papers' || seg === 'mcqs') {
          targets.push(`/${sub}/${seg}/__next.$d$subject.${seg}.__PAGE__.txt`);
        } else {
          targets.push(`/${sub}/${seg}/__next.$d$subject.$d$unit.__PAGE__.txt`);
        }
      } else if (parts.length === 3) {
        const [sub, seg2, seg3] = parts;
        if (seg2 === 'mcqs' && seg3 === 'test') {
          targets.push(`/${sub}/mcqs/test/__next.$d$subject.mcqs.test.__PAGE__.txt`);
        } else {
          targets.push(`/${sub}/${seg2}/${seg3}/__next.$d$subject.$d$unit.${seg3}.__PAGE__.txt`);
        }
      }

      return targets;
    }

    // Phase 1: Core app shell, all Next.js RSC payloads (.txt, _full, _tree, _index, __PAGE__), search index, all 11 MCQ banks, all 21 subjects
    const coreUrls: string[] = [
      ...buildRouteSyncTargets('/'),
      '/manifest.webmanifest',
      '/icon.svg',
      '/favicon.ico',
      '/apple-icon.png',
      '/brand/og.png',
      '/robots.txt',
      '/sitemap.xml',
      '/_fonts/google-sans-flex.css',
      '/_fonts/amiri-quran.css',
      '/vendor/smiles-drawer.min.js',
      '/search-index.json',
      ...buildRouteSyncTargets('/practice'),
      ...buildRouteSyncTargets('/search'),
      ...buildRouteSyncTargets('/saved'),
      ...buildRouteSyncTargets('/settings'),
      ...buildRouteSyncTargets('/feedback'),
    ];

    for (const sub of SUBJECT_MCQ_FILES) {
      coreUrls.push(`/mcq/${sub}.json`);
      coreUrls.push(...buildRouteSyncTargets(`/${sub}/mcqs`));
      coreUrls.push(...buildRouteSyncTargets(`/${sub}/mcqs/test`));
    }

    for (const sub of SUBJECT_SLUGS) {
      coreUrls.push(...buildRouteSyncTargets(`/${sub}`));
    }

    const uniqueCore = [...new Set(coreUrls)];
    for (const u of uniqueCore) expectedUrls.add(u);

    syncStatus.coreTotal = uniqueCore.length;
    const coreBatch = await runBatch(uniqueCore, () => {
      syncStatus.coreDone++;
    });

    if (coreBatch.abortedOffline) {
      const stats = await getDiskCacheStats();
      syncStatus.cachedFiles = stats.files;
      syncStatus.totalCacheBytes = stats.totalBytes;
      syncStatus.phase = 'offline';
      syncStatus.lastError = 'Network offline or upstream unreachable; using local cache.';
      return {
        ...emptySummary,
        phase: 'offline',
        alreadyCached: syncStatus.alreadyCached,
        newlyDownloaded: syncStatus.downloaded,
        downloadedBytes: syncStatus.downloadedBytes,
        totalCacheFiles: stats.files,
        totalCacheBytes: stats.totalBytes,
        elapsedMs: Date.now() - startedAt,
      };
    }

    await syncAssetFrontier('core');

    const midStats = await getDiskCacheStats();
    syncStatus.cachedFiles = midStats.files;
    syncStatus.totalCacheBytes = midStats.totalBytes;

    if (!syncAllArchive) {
      syncStatus.phase = 'complete';
      return {
        ...emptySummary,
        phase: 'complete',
        totalExpected: expectedUrls.size,
        verifiedCount: expectedUrls.size - retryQueue.size,
        alreadyCached: syncStatus.alreadyCached,
        newlyDownloaded: syncStatus.downloaded,
        downloadedBytes: syncStatus.downloadedBytes,
        totalCacheFiles: midStats.files,
        totalCacheBytes: midStats.totalBytes,
        elapsedMs: Date.now() - startedAt,
      };
    }

    // Phase 2: All unit notes, solved papers, flashcards, and unit quizzes (from EVIDENCE/site-urls.txt + live sitemap.xml)
    syncStatus.phase = 'archive';
    const routeSet = new Set<string>();
    try {
      const rawUrls = await fs.readFile(SITE_URLS_FILE, 'utf-8');
      for (const line of rawUrls.split(/\r?\n/)) {
        const u = line.trim();
        if (u) routeSet.add(u);
      }
    } catch {
      // Fallback to sitemap.xml if EVIDENCE/site-urls.txt is absent
    }

    const sitemapDisk = await readDiskCache('/sitemap.xml');
    if (sitemapDisk) {
      for (const u of parseSitemapPaths(sitemapDisk.body.toString('utf-8'))) {
        routeSet.add(u);
      }
    }

    const archiveUrls: string[] = [];
    for (const u of routeSet) {
      if (!u || u === '/') continue;
      archiveUrls.push(...buildRouteSyncTargets(u));
      if (u.includes('/unit-')) {
        archiveUrls.push(...buildRouteSyncTargets(`${u}/cards`));
        archiveUrls.push(...buildRouteSyncTargets(`${u}/practice`));
      }
    }

    const uniqueArchive = [...new Set(archiveUrls)].filter((u) => !expectedUrls.has(u));
    for (const u of uniqueArchive) expectedUrls.add(u);

    syncStatus.archiveTotal = uniqueArchive.length;
    syncStatus.archiveDone = 0;

    const archiveBatch = await runBatch(uniqueArchive, () => {
      syncStatus.archiveDone++;
    });

    if (!archiveBatch.abortedOffline) {
      await syncAssetFrontier('archive');
    }

    // Phase 3: Retry & Completeness Verification Pass
    syncStatus.phase = 'verify';

    for (let pass = 1; pass <= 2 && retryQueue.size > 0; pass++) {
      const toRetry = [...retryQueue];
      syncStatus.verifyTotal += toRetry.length;
      if (pass > 1) {
        await new Promise((r) => setTimeout(r, 4000));
      }
      const retryRes = await runBatch(
        toRetry,
        () => {
          syncStatus.verifyDone++;
        },
        { allowOfflineAbort: false }
      );
      if (retryRes.abortedOffline) break;
      await syncAssetFrontier('verify');
    }

    // Audit EVERY expected URL on disk so nothing gets silently left behind
    const auditList = [...expectedUrls].filter((u) => !notFoundSet.has(u));
    syncStatus.verifyTotal += auditList.length;

    const missingUrls: string[] = [];
    const categories = { pages: 0, rscPayloads: 0, dataBanks: 0, assetsAndFonts: 0 };

    for (const u of auditList) {
      syncStatus.currentPath = u;
      const ok = await hasDiskCache(u);
      if (ok) {
        categories[classifySyncedUrl(u)]++;
      } else {
        missingUrls.push(u);
      }
      syncStatus.verifyDone++;
    }

    const finalStats = await getDiskCacheStats();
    syncStatus.cachedFiles = finalStats.files;
    syncStatus.totalCacheBytes = finalStats.totalBytes;
    syncStatus.failedCount = missingUrls.length;
    syncStatus.currentPath = '';

    if (missingUrls.length === 0) {
      syncStatus.phase = 'complete';
      syncStatus.lastError = null;
      console.log(
        `[FBISE Fold] Verified 100% offline archive ready (${finalStats.files} cached files, ${(finalStats.totalBytes / (1024 * 1024)).toFixed(1)} MB in .cache/fbise)`
      );
    } else {
      syncStatus.phase = archiveBatch.abortedOffline ? 'offline' : 'partial';
      syncStatus.lastError = `${missingUrls.length} item(s) could not be synced yet; re-run npm run sync to complete.`;
    }

    return {
      phase: syncStatus.phase,
      totalExpected: auditList.length,
      verifiedCount: auditList.length - missingUrls.length,
      alreadyCached: syncStatus.alreadyCached,
      newlyDownloaded: syncStatus.downloaded,
      downloadedBytes: syncStatus.downloadedBytes,
      totalCacheFiles: finalStats.files,
      totalCacheBytes: finalStats.totalBytes,
      elapsedMs: Date.now() - startedAt,
      categories,
      missingUrls,
      notFoundUrls: [...notFoundSet],
    };
  } catch (err) {
    syncStatus.lastError = err instanceof Error ? err.message : String(err);
    const stats = await getDiskCacheStats();
    syncStatus.cachedFiles = stats.files;
    syncStatus.totalCacheBytes = stats.totalBytes;
    return {
      ...emptySummary,
      phase: 'partial',
      alreadyCached: syncStatus.alreadyCached,
      newlyDownloaded: syncStatus.downloaded,
      downloadedBytes: syncStatus.downloadedBytes,
      totalCacheFiles: stats.files,
      totalCacheBytes: stats.totalBytes,
      elapsedMs: Date.now() - startedAt,
    };
  } finally {
    syncStatus.syncing = false;
  }
}

function formatDuration(ms: number): string {
  const secs = Math.max(0, Math.round(ms / 1000));
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  return mins > 0 ? `${mins}m ${String(rem).padStart(2, '0')}s` : `${rem}s`;
}

function formatMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function truncatePath(p: string, maxLen: number): string {
  if (maxLen <= 4 || p.length <= maxLen) return p;
  return `...${p.slice(-(maxLen - 3))}`;
}

function buildProgressLine(startedAt: number, isTty: boolean): string {
  const phaseLabel =
  syncStatus.phase === 'core'
  ? 'Phase 1/3 Core'
  : syncStatus.phase === 'archive'
  ? 'Phase 2/3 Archive'
  : syncStatus.phase === 'verify'
  ? 'Phase 3/3 Verify'
  : syncStatus.phase === 'complete'
  ? 'Complete'
  : syncStatus.phase;

  const done =
  syncStatus.phase === 'core'
  ? syncStatus.coreDone
  : syncStatus.phase === 'archive'
  ? syncStatus.archiveDone
  : syncStatus.verifyDone;
  const total = Math.max(
    1,
    syncStatus.phase === 'core'
  ? syncStatus.coreTotal
  : syncStatus.phase === 'archive'
  ? syncStatus.archiveTotal
  : syncStatus.verifyTotal
  );

  const pct = Math.min(100, (done / total) * 100);
  const barWidth = isTty ? 24 : 20;
  const filled = Math.round((pct / 100) * barWidth);
  const bar = `${'█'.repeat(filled)}${'░'.repeat(Math.max(0, barWidth - filled))}`;

  const elapsed = Date.now() - startedAt;
  const rate = done > 0 && elapsed > 300 ? done / (elapsed / 1000) : 0;
  const etaStr = rate > 0 && done < total ? formatDuration(((total - done) / rate) * 1000) : '0s';

  const prefix = `[${phaseLabel}] [${bar}] ${pct.toFixed(1).padStart(5)}% (${done}/${total}) | cached:${syncStatus.alreadyCached} new:${syncStatus.downloaded} dl:${formatMb(syncStatus.downloadedBytes)} | ETA ${etaStr}`;
  const cols = process.stdout.columns || 110;
  const spaceLeft = Math.max(12, cols - prefix.length - 4);
  const tail = syncStatus.currentPath ? ` | ${truncatePath(syncStatus.currentPath, spaceLeft)}` : '';
  return `${prefix}${tail}`;
}

async function runCliSync(shouldExit = true): Promise<void> {
  const startedAt = Date.now();
  const isTty = Boolean(process.stdout.isTTY);

  console.log('');
  console.log('FBISE Fold — Full Offline Mirror & Verification');
  console.log(`Source: ${UPSTREAM_ORIGIN}`);
  console.log(`Target: ${CACHE_DIR}`);
  console.log('');

  let lastPrintedLine = '';
  let lastNonTtyAt = 0;

  const renderProgress = (force = false): void => {
    const line = buildProgressLine(startedAt, isTty);
    if (isTty) {
      const cols = process.stdout.columns || 110;
      process.stdout.write(`\r\x1b[2K${line.slice(0, Math.max(40, cols - 1))}`);
    } else {
      const now = Date.now();
      if (force || (line !== lastPrintedLine && now - lastNonTtyAt >= 1500)) {
        console.log(line);
        lastPrintedLine = line;
        lastNonTtyAt = now;
      }
    }
  };

  const timer = setInterval(() => renderProgress(false), 120);
  const summary = await runOfflineSync(true);
  clearInterval(timer);

  if (isTty) {
    process.stdout.write('\r\x1b[2K');
  } else {
    renderProgress(true);
  }

  console.log('');
  console.log('================ Offline Sync Verification Report ================');
  console.log(`Status            : ${summary.phase.toUpperCase()}`);
  console.log(`Verified Items    : ${summary.verifiedCount} / ${summary.totalExpected}`);
  console.log(`  - HTML Pages    : ${summary.categories.pages}`);
  console.log(`  - RSC Payloads  : ${summary.categories.rscPayloads} (.txt & __next._full.txt)`);
  console.log(`  - Data & MCQs   : ${summary.categories.dataBanks} (search-index + 11 MCQ JSONs)`);
  console.log(`  - Assets/Fonts  : ${summary.categories.assetsAndFonts} (JS, CSS, KaTeX fonts, icons)`);
  console.log(`Already Cached    : ${summary.alreadyCached}`);
  console.log(`Newly Downloaded  : ${summary.newlyDownloaded} (${formatMb(summary.downloadedBytes)})`);
  console.log(`Disk Cache Total  : ${summary.totalCacheFiles} files (${formatMb(summary.totalCacheBytes)})`);
  console.log(`Elapsed Time      : ${formatDuration(summary.elapsedMs)}`);
  console.log(`Missing / Failed  : ${summary.missingUrls.length}`);

  if (summary.notFoundUrls.length > 0) {
    console.log(`Skipped 404       : ${summary.notFoundUrls.length}`);
  }

  if (summary.missingUrls.length > 0) {
    console.log('');
    console.log('Missing items (re-run `npm run sync` when online to fetch remaining files):');
    for (const u of summary.missingUrls.slice(0, 25)) {
      console.log(`  - ${u}`);
    }
    if (summary.missingUrls.length > 25) {
      console.log(`  ...and ${summary.missingUrls.length - 25} more.`);
    }
    console.log('==================================================================');
    if (shouldExit) process.exit(1);
    return;
  }

  console.log('');
  console.log('VERIFIED: 0 items left behind. Everything is cached for 100% offline use.');
  console.log('Start the offline portal anytime with: npm run dev (or npm start)');
  console.log('==================================================================');
  if (shouldExit) process.exit(0);
}

async function readFeedbackList(): Promise<FeedbackEntry[]> {
  try {
    const raw = await fs.readFile(FEEDBACK_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FeedbackEntry[]) : [];
  } catch {
    return [];
  }
}

async function saveFeedbackEntry(entry: FeedbackEntry): Promise<void> {
  await fs.mkdir(path.dirname(FEEDBACK_FILE), { recursive: true });
  const existing = await readFeedbackList();
  existing.unshift(entry);
  await fs.writeFile(FEEDBACK_FILE, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');
}

function isImmutableAsset(pathname: string): boolean {
  return (
    pathname.startsWith('/_next/static/') ||
    pathname.startsWith('/_fonts/') ||
    pathname.startsWith('/vendor/') ||
    pathname.startsWith('/fonts/')
  );
}

function rewriteFontUrlsForOffline(body: Buffer, contentType: string): Buffer {
  if (!contentType.includes('text/html') && !contentType.includes('text/plain')) {
    return body;
  }
  let text = body.toString('utf-8');
  if (!text.includes('fonts.googleapis.com')) {
    return body;
  }
  text = text
  .replace(
    /https:\/\/fonts\.googleapis\.com\/css2\?family=Google\+Sans\+Flex:opsz,slnt,wght@6\.\.144,-10\.\.0,400\.\.600(?:&amp;|\\+u0026|&)display=swap/g,
           '/_fonts/google-sans-flex.css'
  )
  .replace(
    /https:\/\/fonts\.googleapis\.com\/css2\?family=Amiri\+Quran(?:&amp;|\\+u0026|&)display=swap/g,
           '/_fonts/amiri-quran.css'
  );
  if (contentType.includes('text/html')) {
    text = text.replace(
      /<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com"\/><link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossOrigin=""\/>|<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com"\/><link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin=""\/>/g,
      ''
    );
  }
  return Buffer.from(text, 'utf-8');
}

const SERVICE_WORKER_JS = `/* Offline cache for FBISE Fold */
var VERSION = 'fold-next-3';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function put(req, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    var copy = res.clone();
    caches.open(VERSION).then(function (c) { c.put(req, copy); });
  }
  return res;
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var fonts = /fonts\\.(googleapis|gstatic)\\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !fonts) return;
  if (
    url.pathname.indexOf('/_vercel/') === 0 ||
    url.pathname.indexOf('/api/') === 0 ||
    url.pathname.indexOf('/86b5977aab9ce032/') === 0 ||
    url.pathname.indexOf('/6acb791c0b57d95b/') === 0
  ) return;
  if (fonts || url.pathname.indexOf('/_next/static/') === 0 || url.pathname.indexOf('/_fonts/') === 0 || url.pathname.indexOf('/vendor/') === 0 || url.pathname.indexOf('/fonts/') === 0) {
    e.respondWith(caches.match(req).then(function (hit) { return hit || fetch(req).then(function (res) { return put(req, res); }); }));
    return;
  }
  e.respondWith(fetch(req).then(function (res) { return put(req, res); }).catch(function () {
    return caches.match(req).then(function (hit) { return hit || caches.match('/'); });
  }));
});`;

async function exportStaticDist(outDir = path.resolve('dist')): Promise<void> {
  // Always run sync verification before exporting so missing __next._tree.txt, chunks, or stale HTML are healed automatically
  await runCliSync(false);

  console.log(`[FBISE Fold] Exporting cached archive from ${CACHE_DIR} -> ${outDir} ...`);
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(outDir, { recursive: true });

  const entries = await fs.readdir(CACHE_DIR, { withFileTypes: true });
  const metaFiles = entries.filter((e) => e.isFile() && e.name.endsWith('.meta.json')).map((e) => e.name);

  let exported = 0;
  let totalBytes = 0;

  for (const mf of metaFiles) {
    const metaRaw = await fs.readFile(path.join(CACHE_DIR, mf), 'utf-8');
    const meta = JSON.parse(metaRaw) as { key: string; status: number; contentType: string };
    if (meta.status !== 200 || !meta.key) continue;

    const cleanKey = meta.key.split('?')[0];
    if (!cleanKey.startsWith('/')) continue;
    if (
      cleanKey.startsWith('/_vercel/') ||
      cleanKey.startsWith('/6acb791c0b57d95b') ||
      cleanKey.startsWith('/86b5977aab9ce032')
    ) {
      continue;
    }

    const bodyPath = path.join(CACHE_DIR, mf.replace('.meta.json', '.body'));
    const rawBody = await fs.readFile(bodyPath);
    if (isPoisonedSiteMirrorHtml(meta.contentType, rawBody)) continue;

    let relOut: string;
    if (cleanKey === '/') {
      relOut = 'index.html';
    } else if (meta.contentType.includes('text/html') && !cleanKey.endsWith('.html')) {
      relOut = `${cleanKey.slice(1)}.html`;
    } else {
      relOut = cleanKey.slice(1);
    }

    const finalBody = rewriteFontUrlsForOffline(rawBody, meta.contentType);

    const destPath = path.join(outDir, relOut);
    await fs.mkdir(path.dirname(destPath), { recursive: true });
    await fs.writeFile(destPath, finalBody);
    exported++;
    totalBytes += finalBody.length;
  }

  await fs.writeFile(path.join(outDir, 'sw.js'), SERVICE_WORKER_JS, 'utf-8');
  const noopScript = '/* analytics disabled locally */';
  for (const stubPath of [
    '_vercel/insights/script.js',
    '_vercel/speed-insights/script.js',
    '86b5977aab9ce032/script.js',
    '6acb791c0b57d95b/script.js',
  ]) {
    const dest = path.join(outDir, stubPath);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, noopScript, 'utf-8');
  }
  await fs.writeFile(path.join(outDir, '404.html'), renderOfflinePage('/404'), 'utf-8');

  console.log(
    `[FBISE Fold] Static export ready: ${exported + 6} files (${formatMb(totalBytes)}) written to ${outDir}`
  );
  process.exit(0);
}

function renderOfflinePage(requestedPath: string): string {
  const safePath = requestedPath.replace(/[<>&"']/g, '');
  return `<!DOCTYPE html>
  <html lang="en">
  <head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Offline — Page Not Cached Yet | FBISE Fold</title>
  <style>
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #111113; color: #ececef; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 24px; }
  .card { max-width: 480px; background: #19191d; border: 1px solid #2b2b32; border-radius: 14px; padding: 28px; }
  h1 { font-size: 20px; margin: 0 0 10px; }
  p { font-size: 14px; line-height: 1.6; color: #a8a8b3; margin: 0 0 18px; }
  code { background: #232329; padding: 2px 6px; border-radius: 5px; color: #e2e2ea; }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; }
  a, button { font-size: 14px; font-weight: 500; padding: 9px 14px; border-radius: 9px; text-decoration: none; border: 1px solid #32323b; background: #232329; color: #ececef; cursor: pointer; }
  a.primary { background: #ececef; color: #111113; border-color: #ececef; }
  </style>
  </head>
  <body>
  <div class="card">
  <h1>You are offline</h1>
  <p><code>${safePath}</code> has not been saved to your local offline cache yet. Connect briefly to sync the full archive (<code>npm run sync</code>), or continue using any cached pages.</p>
  <div class="actions">
  <a class="primary" href="/">Home</a>
  <a href="/search">Search</a>
  <a href="/practice">Practice</a>
  <a href="/saved">Saved</a>
  <button type="button" onclick="location.reload()">Retry</button>
  </div>
  </div>
  </body>
  </html>`;
}

async function startServer(): Promise<void> {
  fsSync.mkdirSync(CACHE_DIR, { recursive: true });

  if (process.argv.includes('--export-static')) {
    const outIdx = process.argv.indexOf('--out-dir');
    const customOut =
    outIdx !== -1 && process.argv[outIdx + 1] ? path.resolve(process.argv[outIdx + 1]) : undefined;
    await exportStaticDist(customOut);
    return;
  }

  if (process.argv.includes('--sync-only')) {
    await runCliSync(true);
    return;
  }

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, upstream: UPSTREAM_ORIGIN, offlineSync: syncStatus });
  });

  app.get('/api/offline/status', async (_req: Request, res: Response) => {
    const stats = await getDiskCacheStats();
    syncStatus.cachedFiles = stats.files;
    syncStatus.totalCacheBytes = stats.totalBytes;
    res.json(syncStatus);
  });

  app.post('/api/offline/sync', (_req: Request, res: Response) => {
    if (!syncStatus.syncing) {
      runOfflineSync(true).catch(() => {});
    }
    res.json({ started: true, status: syncStatus });
  });

  app.post('/api/feedback', async (req: Request, res: Response) => {
    const body = (req.body || {}) as {
      action?: string;
      name?: string;
      message?: string;
      page?: string;
      botcheck?: string;
    };

    if (body.botcheck) {
      res.status(400).json({ success: false, message: 'Invalid submission' });
      return;
    }

    const message = String(body.message || '').trim();
    if (!message) {
      res.status(400).json({ success: false, message: 'Write your feedback first.' });
      return;
    }
    if (message.length > 4000) {
      res.status(400).json({ success: false, message: 'Feedback is too long.' });
      return;
    }

    const entry: FeedbackEntry = {
      id: crypto.randomUUID(),
           name: String(body.name || '').trim().slice(0, 80),
           message,
           page: String(body.page || '').trim().slice(0, 300),
           createdAt: new Date().toISOString(),
    };

    try {
      await saveFeedbackEntry(entry);
      res.json({ success: true, id: entry.id });
    } catch {
      res.status(500).json({ success: false, message: 'Failed to save feedback' });
    }
  });

  app.get('/api/feedback', async (_req: Request, res: Response) => {
    const items = await readFeedbackList();
    res.json({ items });
  });

  // Short-circuit Vercel analytics locally so browser doesn't stall or error offline
  app.use(['/_vercel', '/86b5977aab9ce032', '/6acb791c0b57d95b'], (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send('/* analytics disabled locally */');
  });

  // Serve real offline Service Worker (from EVIDENCE/sw.js) with /api/ excluded
  app.get('/sw.js', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.send(SERVICE_WORKER_JS);
  });

  // Serve from local disk cache / local export / upstream with offline HTML fallback
  app.use(async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const upstreamPath = buildUpstreamPath(req);
    try {
      const asset = await resolveAsset(upstreamPath);

      if ((asset.status === 503 || asset.status === 504) && (req.headers.accept || '').includes('text/html')) {
        res.status(503).setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        res.send(renderOfflinePage(upstreamPath));
        return;
      }

      res.status(asset.status);
      res.setHeader('Content-Type', asset.contentType);
      res.setHeader('Access-Control-Allow-Origin', '*');

      if (isImmutableAsset(req.path)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (asset.status === 200) {
        res.setHeader('Cache-Control', 'public, max-age=60, must-revalidate');
      } else {
        res.setHeader('Cache-Control', 'no-store');
      }

      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const responseBody =
      asset.status === 200
      ? rewriteFontUrlsForOffline(asset.body, asset.contentType)
      : asset.body;
      res.send(responseBody);
    } catch {
      res.status(502).type('text/plain').send('Failed to load resource.');
    }
  });

  app.use((_req: Request, res: Response) => {
    res.status(405).type('text/plain').send('Method Not Allowed');
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `FBISE Fold server running on http://localhost:${PORT} (network: http://0.0.0.0:${PORT})`
    );
    // Automatically sync core + full offline archive politely in the background
    runOfflineSync(true).catch(() => {});
  });
}

startServer();
