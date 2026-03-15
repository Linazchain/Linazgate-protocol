/**
 * Linaz Service Worker
 * Strategy:
 *   - App shell (HTML, CSS, JS) → Cache First
 *   - API calls → Network First with cache fallback
 *   - Static assets (fonts, icons) → Cache First
 *   - Market data → Network Only (always fresh)
 */

const CACHE_VERSION  = 'linaz-v1';
const SHELL_CACHE    = `${CACHE_VERSION}-shell`;
const STATIC_CACHE   = `${CACHE_VERSION}-static`;
const API_CACHE      = `${CACHE_VERSION}-api`;

const SHELL_URLS = [
  '/',
  '/home',
  '/markets',
  '/trade',
  '/wallet',
  '/discover',
];

const STATIC_EXTENSIONS = ['.woff2', '.woff', '.ttf', '.png', '.svg', '.ico'];

// Network-only — always fetch fresh
const NETWORK_ONLY = [
  '/api/market/prices',
  '/api/market/orderbook',
  '/api/market/trades',
];

// ── Install ────────────────────────────────────────────────────────────────
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(cache => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting())
  );
});

// ── Activate ───────────────────────────────────────────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k.startsWith('linaz-') && k !== CACHE_VERSION && !k.startsWith(CACHE_VERSION))
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ── Fetch strategy ─────────────────────────────────────────────────────────
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and cross-origin
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Network only — market data
  if (NETWORK_ONLY.some(p => url.pathname.startsWith(p))) {
    event.respondWith(fetch(request));
    return;
  }

  // Static assets — cache first
  if (STATIC_EXTENSIONS.some(ext => url.pathname.endsWith(ext)) ||
      url.pathname.startsWith('/_next/static/') ||
      url.pathname.startsWith('/crypto-icons/')) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(res => {
          const clone = res.clone();
          caches.open(STATIC_CACHE).then(c => c.put(request, clone));
          return res;
        });
      })
    );
    return;
  }

  // API cache — network first, cache fallback
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then(res => {
          const clone = res.clone();
          caches.open(API_CACHE).then(c => c.put(request, clone));
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // App shell — cache first
  event.respondWith(
    caches.match(request).then(cached => cached ?? fetch(request))
  );
});

// ── Push notifications ─────────────────────────────────────────────────────
self.addEventListener('push', (event) => {
  if (!event.data) return;
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title ?? 'Linaz', {
      body:    data.body,
      icon:    '/icons/icon-192.png',
      badge:   '/icons/icon-96.png',
      tag:     data.tag ?? 'linaz-notification',
      data:    { url: data.url ?? '/home' },
      actions: data.actions ?? [],
    })
  );
});

// ── Notification click ─────────────────────────────────────────────────────
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data?.url ?? '/home';
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(list => {
      const existing = list.find(c => c.url.includes(url));
      if (existing) return existing.focus();
      return clients.openWindow(url);
    })
  );
});
