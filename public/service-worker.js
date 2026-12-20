/* eslint-disable no-restricted-globals */
/**
 * ABC Alphabet Learning Games - Offline-Capable Service Worker
 *
 * Uses relative paths resolved against `self.registration.scope`, so it works
 * seamlessly both on root domains AND on GitHub Pages repository subpaths
 * (e.g., https://username.github.io/repo-name/).
 *
 * During `vite build`, the `inject-sw-precache` plugin replaces the
 * __PRECACHE_MANIFEST__ array with every built HTML, CSS, JS, image, and icon
 * asset in `dist/` and bumps the cache version automatically.
 */

const CACHE_VERSION = '__CACHE_VERSION__';
const PRECACHE_NAME = `abc-games-precache-${CACHE_VERSION}`;
const RUNTIME_NAME = `abc-games-runtime-${CACHE_VERSION}`;

const INJECTED_ASSETS = /* __PRECACHE_MANIFEST__ */ [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

const toScopedUrl = (relativePath) =>
  new URL(relativePath, self.registration.scope).toString();

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PRECACHE_NAME);
      const uniquePaths = Array.from(new Set(INJECTED_ASSETS));

      // Cache assets resiliently so a single missing/transient file never
      // aborts service worker installation on Android Chrome.
      await Promise.allSettled(
        uniquePaths.map(async (relPath) => {
          const url = toScopedUrl(relPath);
          const response = await fetch(url, { cache: 'reload' });
          if (response.ok) {
            await cache.put(url, response);
          }
        })
      );

      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((name) => name.startsWith('abc-games-') && name !== PRECACHE_NAME && name !== RUNTIME_NAME)
          .map((name) => caches.delete(name))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle GET requests over http(s)
  if (request.method !== 'GET') return;
  const requestUrl = new URL(request.url);
  if (requestUrl.protocol !== 'http:' && requestUrl.protocol !== 'https:') return;

  // Never intercept cross-origin APIs unrelated to fonts
  const isSameOrigin = requestUrl.origin === self.location.origin;
  const isGoogleFont =
    requestUrl.hostname === 'fonts.googleapis.com' ||
    requestUrl.hostname === 'fonts.gstatic.com';

  if (!isSameOrigin && !isGoogleFont) return;

  // 1. Navigation requests (opening the app, refreshing, deep routes):
  // Network-first, falling back to cached app shell (`./index.html`) so the
  // installed PWA ALWAYS opens offline instead of showing a blank page.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const networkResponse = await fetch(request);
          if (networkResponse.ok) {
            const cache = await caches.open(RUNTIME_NAME);
            cache.put(toScopedUrl('./index.html'), networkResponse.clone());
          }
          return networkResponse;
        } catch {
          const cachedShell =
            (await caches.match(request)) ||
            (await caches.match(toScopedUrl('./index.html'))) ||
            (await caches.match(toScopedUrl('./')));
          if (cachedShell) return cachedShell;
          return new Response(
            '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ABC Games - Offline</title></head><body style="font-family:system-ui,sans-serif;text-align:center;padding:3rem;background:#E0F2FE;color:#0F172A"><h1>ABC Games is Offline</h1><p>Please reconnect once to finish saving the game for offline play.</p></body></html>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 503 }
          );
        }
      })()
    );
    return;
  }

  // 2. Google Fonts (CSS + woff2 files): Cache-first for fast offline typography
  if (isGoogleFont) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        try {
          const networkResponse = await fetch(request);
          if (networkResponse.ok || networkResponse.type === 'opaque') {
            const cache = await caches.open(RUNTIME_NAME);
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          return cached || Response.error();
        }
      })()
    );
    return;
  }

  // 3. Same-origin static assets (JS, CSS, images, icons, manifest):
  // Cache-first with background stale-while-revalidate refresh when online.
  event.respondWith(
    (async () => {
      const cached = await caches.match(request, { ignoreSearch: false });
      const fetchPromise = fetch(request)
        .then(async (networkResponse) => {
          if (networkResponse.ok) {
            const cache = await caches.open(RUNTIME_NAME);
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(() => null);

      if (cached) {
        // Keep updating silently in background without blocking load
        event.waitUntil(fetchPromise);
        return cached;
      }

      const fresh = await fetchPromise;
      if (fresh) return fresh;

      // Fallback to root-cached manifest/index if requested cleanly
      if (request.destination === 'document') {
        const fallbackDoc = await caches.match(toScopedUrl('./index.html'));
        if (fallbackDoc) return fallbackDoc;
      }
      return Response.error();
    })()
  );
});
