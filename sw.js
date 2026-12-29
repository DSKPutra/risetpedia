const C = 'risetpedia-v14';
const A = ['./', 'index.html', 'katalog.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then((c) => c.addAll(A)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function cacheable(response) {
  return response && response.ok && response.type === 'basic';
}

function putInCache(request, response) {
  if (!cacheable(response)) return Promise.resolve();
  const copy = response.clone();
  return caches.open(C).then((c) => c.put(request, copy)).catch(() => {});
}

// Network-first for HTML/JSON so catalog updates reach returning users;
// stale-while-revalidate for other same-origin assets. Cross-origin and
// non-GET requests (e.g. Google Identity Services) are never intercepted,
// and error responses are never written to the offline cache.
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const u = new URL(request.url);
  if (u.origin !== self.location.origin) return;

  const fresh = request.mode === 'navigate'
    || u.pathname.endsWith('/')
    || u.pathname.endsWith('.html')
    || u.pathname.endsWith('.json');

  if (fresh) {
    e.respondWith(
      fetch(request)
        .then((r) => { e.waitUntil(putInCache(request, r)); return r; })
        .catch(() => caches.match(request, { ignoreSearch: true })
          .then((hit) => hit || (request.mode === 'navigate' ? caches.match('index.html') : Response.error())))
    );
    return;
  }

  e.respondWith(
    caches.match(request, { ignoreSearch: true }).then((hit) => {
      const network = fetch(request)
        .then((r) => { e.waitUntil(putInCache(request, r)); return r; })
        .catch(() => hit || Response.error());
      return hit || network;
    })
  );
});
