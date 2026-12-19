const CACHE = 'hamza-site-v9'; // bump the version to clear the old cache automatically
const OFFLINE = ['/', '/icon-192.png'];
const NEVER_CACHE = ['/admin-dashboard', '/records', '/preview']; // the admin page is never cached

// Saves the offline page together with the scripts it needs, so it still works with no network.
async function precacheOffline(c) {
  const res = await fetch('/offline');
  if (!res.ok) return;
  await c.put('/offline', res.clone());
  const html = await res.text();
  const files = [...new Set(html.match(/\/_app\/[^"'\s)]+\.(?:js|css)/g) || [])];
  await Promise.all(files.map((u) => c.add(u).catch(() => {})));
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => Promise.all([...OFFLINE.map((u) => c.add(u).catch(() => {})), precacheOffline(c).catch(() => {})]))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (NEVER_CACHE.some((p) => url.pathname.startsWith(p))) return; // go straight to the network
  if (url.searchParams.has('pv')) return; // dashboard previews are never cached
  // pages and page data always revalidate (GitHub Pages max-age=600)
  const fresh = req.mode === 'navigate' || url.pathname.endsWith('/__data.json');
  e.respondWith(
    fetch(req, fresh ? { cache: 'no-cache' } : undefined)
      .then((res) => {
        if (res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        } else if (res.status === 404 || res.status === 410) {
          // a deleted page must not come back from the offline copy
          e.waitUntil(caches.open(CACHE).then((c) => c.delete(req)).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('/offline').then((o) => o || caches.match('/')) : Response.error())))
  );
});
