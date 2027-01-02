// cargaran-ratings-v20 — app-shell service worker.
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
// v9: rank-movement-v1 (▲n/▼n markers from data.js prevRank, snapshotted
//     Nov 30, 2026 for the Dec 2 composite) + prob-split-v1 (prediction
//     cards use the standard split-bar component with both % set large).
// v20: Jan 02, 2027 ratings refresh (bowls + CFP first round; CFP quarterfinal
//     predictions) — cache bump so returning visitors get the new data.js.
// v19: Jan 01, 2027 ratings refresh (bowls + CFP first round; CFP quarterfinal
//     predictions) — cache bump so returning visitors get the new data.js.
// v18: Dec 31, 2026 ratings refresh (bowls + CFP first round; CFP quarterfinal
//     predictions) — cache bump so returning visitors get the new data.js.
// v17: Dec 30, 2026 ratings refresh (bowls + CFP first round; CFP quarterfinal
//     predictions) — cache bump so returning visitors get the new data.js.
// v16: Dec 29, 2026 ratings refresh (bowls + CFP first round; CFP quarterfinal
//     predictions) — cache bump so returning visitors get the new data.js.
// v15: Dec 28, 2026 ratings refresh (bowls + CFP first round; CFP quarterfinal
//     predictions) — cache bump so returning visitors get the new data.js.
// v14: Dec 27, 2026 ratings refresh (bowls + CFP first round; CFP quarterfinal
//     predictions) — cache bump so returning visitors get the new data.js.
// v13: Dec 26, 2026 ratings refresh (bowls + CFP first round; CFP quarterfinal
//     predictions) — cache bump so returning visitors get the new data.js.
// v12: Dec 4, 2026 improvement pass — all138-toggle-v1 (postseason
//     picture stays the default; all 138 one tap away), myteams-strip-v1
//     (followed teams pinned above the table + starred in it),
//     closest-call-v1 (FanMatch-pattern badge on the week's closest
//     published prediction). CACHE const aligned to the header version
//     (it had lagged at v10).
const CACHE = 'cargaran-ratings-v20';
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

/* my-cargaran-v1: Web Push display plumbing (Phase B notifications).
   The handlers are standard-shape and inert until a sending service
   exists: a push payload {title, body, url} displays as a notification;
   a tap opens the app (deep link carried in the payload). Local
   notifications fired while the app is open use showNotification and
   never pass through here. */
self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) { d = { body: event.data ? event.data.text() : '' }; }
  const title = d.title || 'Cargaran';
  event.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    icon: 'icon-192.png',
    data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ('focus' in c) { if (c.navigate) c.navigate(target); return c.focus(); } }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    })
  );
});
