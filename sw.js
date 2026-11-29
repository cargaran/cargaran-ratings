// cargaran-ratings-v8 — app-shell service worker.
// Cache-first shell. The app has no live data feeds: ratings and predictions
// ship inside data.js, so a weekly refresh replaces data.js (and this cache
// version bumps with it when the shell itself changes).
// v4: game-day email signup blocks added to index.html and about.html.
// v5: ratings table rebuilt — CFP / AP / Coaches poll columns added in
// Danny's order (CFP, Team, AP, Coaches, Cargaran, Record, Conference).
// v6: team logos in the table's Team column (team-logos-v1).
//     ratings-click-fix-v1 rides this deploy: tappable team rows with an
//     expanding detail row, plus ad-overlay-click-fix-v1 (the ad overlay's
//     Close is enabled immediately and the backdrop dismisses it).
// v7: ratings-detail-read-v2 — the expanded detail row is now a short
//     fan-first read (win probability vs an average FBS team, what the
//     record says vs the rating, conference standing, poll divergence,
//     playoff-field line) instead of a repeat of the row's numbers.
const CACHE = 'cargaran-ratings-v8';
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
