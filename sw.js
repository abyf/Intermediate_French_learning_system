// ============================================================
// Service Worker — offline-first, network-first strategy.
// Increment CACHE_VERSION on every deploy to force a clean cache.
// ============================================================
const CACHE_VERSION = 'lfa-v21';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './content.js',
  './illustrations.js',
  './weekly-plan.js',
  './i18n.js',
  './auth.js',
  './app.js',
  './manifest.json',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './icons/nipponmboa-mark.svg',
  './icons/culture-pattern.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        const clone = response.clone();
        caches.open(CACHE_VERSION).then(cache => cache.put(event.request, clone));
      }
      return response;
    }).catch(() =>
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        if (event.request.destination === 'document') return caches.match('./index.html');
      })
    )
  );
});
