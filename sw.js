// cargaran-ratings-v3 — app-shell service worker.
// Cache-first shell. The app has no live data feeds: ratings and predictions
// ship inside data.js, so a weekly refresh replaces data.js (and this cache
// version bumps with it when the shell itself changes).
const CACHE = 'cargaran-ratings-v3';
const SHELL = ['./', './index.html', './about.html', './data.js', './manifest.json', './icon-192.png', './icon-512.png', './icon-512-maskable.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; // cross-origin: network only
  event.respondWith(caches.match(event.request, { ignoreSearch: true }).then((hit) => hit || fetch(event.request)));
});
