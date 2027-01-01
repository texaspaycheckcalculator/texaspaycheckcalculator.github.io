const CACHE = 'tpc-shell-v2';
const STATIC_PRECACHE = [
  '/offline.html',
  '/es/offline.html',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/favicon.svg',
];
const CORE_PAGES = [
  '/',
  '/es/',
  '/florida-paycheck-calculator/',
  '/california-paycheck-calculator/',
  '/nyc-paycheck-calculator/',
  '/after-taxes/',
  '/es/despues-de-impuestos/',
];

async function precache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(STATIC_PRECACHE);
  const assets = new Set();
  await Promise.all(
    CORE_PAGES.map(async (page) => {
      try {
        const response = await fetch(page, { cache: 'reload' });
        if (!response.ok) return;
        const html = await response.clone().text();
        for (const match of html.matchAll(/(?:href|src)="(\/_astro\/[^"]+)"/g)) {
          assets.add(match[1]);
        }
        await cache.put(new Request(page), response);
      } catch {
        /* A missing core page should not block service worker installation. */
      }
    }),
  );
  await Promise.all(
    [...assets].map((asset) =>
      cache.add(asset).catch(() => {
        /* Ignore a single asset failure; visited assets are cached at runtime. */
      }),
    ),
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('tpc-shell-') && key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/embed' || url.pathname.startsWith('/embed/') || url.pathname === '/es/embed' || url.pathname.startsWith('/es/embed/')) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request, { ignoreSearch: true });
          if (cached) return cached;
          const offline = await caches.match(url.pathname.startsWith('/es/') ? '/es/offline.html' : '/offline.html');
          return offline || Response.error();
        }),
    );
    return;
  }

  if (
    url.pathname.startsWith('/_astro/') ||
    /\.(?:png|jpg|jpeg|svg|webp|ico|woff2?)$/.test(url.pathname)
  ) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
            }
            return response;
          }),
      ),
    );
  }
});
