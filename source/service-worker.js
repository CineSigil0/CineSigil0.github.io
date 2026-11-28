const CACHE_PREFIX = 'cinesigil-notebook-';
const CACHE = `${CACHE_PREFIX}v2`;
const OFFLINE = '/offline.html';

self.addEventListener('install', event => {
  const assets = [
    '/', OFFLINE, '/css/notebook.css', '/css/index.css', '/css/var.css',
    '/js/notebook.js', '/js/main.js', '/js/utils.js', '/images/daybreak.webp'
  ];
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(assets)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  if (sameOrigin && url.pathname.startsWith('/admin/')) return;
  const isBlogImage = url.origin === 'https://cinesigil-notes-media.pages.dev' && url.pathname.startsWith('/images/');
  if (!sameOrigin && !isBlogImage) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok || (isBlogImage && response.type === 'opaque')) {
        await cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch {
      const cached = await cache.match(request);
      if (cached) return cached;
      return request.mode === 'navigate' ? cache.match(OFFLINE) : Response.error();
    }
  })());
});
