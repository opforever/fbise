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
const MAX_CONCURRENT_UPSTREAM = 5;
const UPSTREAM_DISPATCH_GAP_MS = 30;
const UPSTREAM_TIMEOUT_MS = 8000;
const MEMORY_CACHE_LIMIT = 250;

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

const memoryCache = new Map<string, CachedAsset>();
const notFoundCache = new Map<string, number>();
const inFlight = new Map<string, Promise<CachedAsset>>();

interface QueueTask {
  priority: number; // 0 = high (JS/CSS/HTML/icons), 1 = low (prefetch .txt / big JSON)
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
    if (priority === 0) {
      const firstLowIdx = queue.findIndex((t) => t.priority > 0);
      if (firstLowIdx === -1) {
        queue.push(task);
      } else {
        queue.splice(firstLowIdx, 0, task);
      }
    } else {
      queue.push(task);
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
  const url = `${UPSTREAM_ORIGIN}${upstreamPath}`;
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
        console.warn(
          `[FBISE Fold] Upstream ${res.status}${mitigated ? ' (' + mitigated + ')' : ''} for ${upstreamPath}`
        );
        const fallbackBuf = Buffer.from(await res.arrayBuffer());
        return {
          status: mitigated ? 503 : res.status,
          contentType: res.headers.get('content-type') || 'text/plain; charset=utf-8',
          body: fallbackBuf,
          cachedAt: Date.now(),
        };
      }

      const body = Buffer.from(await res.arrayBuffer());
      const contentType = res.headers.get('content-type') || 'application/octet-stream';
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
      console.warn(`[FBISE Fold] Upstream fetch failed for ${upstreamPath}: ${msg}`);
      return {
        status: 504,
        contentType: 'text/plain; charset=utf-8',
        body: Buffer.from(`Upstream timeout or network error for ${upstreamPath}`),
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

async function resolveAsset(upstreamPath: string): Promise<CachedAsset> {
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
    setMemoryCache(upstreamPath, diskHit);
    return diskHit;
  }

  const existingFlight = inFlight.get(upstreamPath);
  if (existingFlight) {
    return existingFlight;
  }

  const priority = getPathPriority(upstreamPath);
  const promise = enqueueUpstream(priority, () => fetchFromUpstreamWithRetry(upstreamPath))
    .then(async (asset) => {
      if (asset.status === 200) {
        setMemoryCache(upstreamPath, asset);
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
    pathname.startsWith('/vendor/') ||
    pathname.startsWith('/fonts/')
  );
}

async function startServer(): Promise<void> {
  fsSync.mkdirSync(CACHE_DIR, { recursive: true });

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, upstream: UPSTREAM_ORIGIN });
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

  // Short-circuit Vercel analytics locally so browser doesn't stall or error
  app.use('/_vercel', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send('/* analytics disabled locally */');
  });

  // Clean Service Worker that clears any stale caches in preview/local browser
  app.get('/sw.js', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.send(`
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
`.trim());
  });

  // Mirror/cache all GET and HEAD requests to fbisefold.vercel.app
  app.use(async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const upstreamPath = buildUpstreamPath(req);
    try {
      const asset = await resolveAsset(upstreamPath);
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
      res.send(asset.body);
    } catch {
      res.status(502).type('text/plain').send('Failed to load upstream resource.');
    }
  });

  app.use((_req: Request, res: Response) => {
    res.status(405).type('text/plain').send('Method Not Allowed');
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FBISE Fold server running on http://localhost:${PORT} (network: http://0.0.0.0:${PORT})`);
    // Warm home page in background so initial visit is instant
    resolveAsset('/').catch(() => {});
  });
}

startServer();
