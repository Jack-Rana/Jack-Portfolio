const CACHE_NAME = 'jack-rana-portfolio-v6';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/og-card.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  if (reqUrl.pathname.endsWith('/service-worker.js')) return;

  const isHtml = event.request.mode === 'navigate' ||
    (event.request.headers.get('accept') || '').includes('text/html');

  if (isHtml) {
    let cachePromise = Promise.resolve();
    const htmlResponse = fetch(event.request)
      .then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          cachePromise = caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request)
        .then(cached => cached || caches.match('./index.html'))
        .then(fallback => fallback || Response.error()));

    event.respondWith(htmlResponse);
    event.waitUntil(htmlResponse.then(() => cachePromise));
    return;
  }

  let revalidatePromise = Promise.resolve();
  const assetResponse = caches.match(event.request).then(cached => {
    const networkFetch = fetch(event.request)
      .then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          return caches.open(CACHE_NAME)
            .then(cache => cache.put(event.request, copy))
            .then(() => response);
        }
        return response;
      })
      .catch(() => cached || Response.error());

    if (cached) {
      revalidatePromise = networkFetch.then(() => {});
      return cached;
    }
    return networkFetch;
  });

  event.respondWith(assetResponse);
  event.waitUntil(assetResponse.then(() => revalidatePromise));
});
