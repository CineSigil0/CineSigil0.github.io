const CACHE_PREFIX = 'cinesigil-notebook-';
const CORE = `${CACHE_PREFIX}v3-core`;
const RUNTIME = `${CACHE_PREFIX}v3-runtime`;
const OFFLINE = '/offline.html';
const precache = [
  '/', OFFLINE, '/manifest.webmanifest', '/icons/notebook-192.png',
  '/css/notebook.css?v=3', '/css/notebook-intro.css', '/css/notebook-community.css?v=2',
  '/css/index.css', '/css/var.css', '/js/notebook.js?v=3', '/js/main.js', '/js/utils.js',
  '/images/daybreak.webp', '/images/curtain-mascot.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CORE).then(cache => cache.addAll(precache)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && ![CORE, RUNTIME].includes(key))
      .map(key => caches.delete(key)));
    if (self.registration.navigationPreload) {
      await self.registration.navigationPreload.enable().catch(() => {});
    }
    await self.clients.claim();
  })());
});

const assetTypes = new Set(['style', 'script', 'font', 'image', 'manifest']);
const mediaOrigin = 'https://cinesigil-notes-media.pages.dev';

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range') || request.headers.has('authorization')) return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const isNavigation = sameOrigin && request.mode === 'navigate';
  const isCdnImage = url.origin === mediaOrigin && url.pathname.startsWith('/images/') && request.destination === 'image';
  const isAsset = sameOrigin && assetTypes.has(request.destination);
  if (/^\/admin(?:\/|$)/.test(url.pathname) || (!isNavigation && !isAsset && !isCdnImage)) return;

  event.respondWith((async () => {
    const runtime = await caches.open(RUNTIME);
    const cached = () => runtime.match(request).then(value => value || caches.match(request, { cacheName: CORE }));

    if (isCdnImage) {
      const image = await cached();
      if (image) return image;
    }
    try {
      const preloaded = isNavigation ? await Promise.resolve(event.preloadResponse).catch(() => undefined) : undefined;
      const response = preloaded || await fetch(request);
      if (response.ok || (isCdnImage && response.type === 'opaque')) {
        await remember(runtime, request, response.clone()).catch(() => {});
      }
      return response;
    } catch {
      const fallback = await cached();
      if (fallback) return fallback;
      if (isNavigation) return await caches.match(OFFLINE, { cacheName: CORE }) || Response.error();
      return Response.error();
    }
  })());
});

async function remember(cache, request, response) {
  await cache.put(request, response);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - 72)).map(key => cache.delete(key)));
}
