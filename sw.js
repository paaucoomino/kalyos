/* Kalyos · service worker: funciona sense connexió.
   Canvia CACHE a cada publicació perquè els mòbils baixin la versió nova. */
const CACHE = 'kalyos-v51-1';
const CORE = [
  './',
  './index.html',
  './css/kalyos.min.css',
  './js/kalyos.min.js',
  './js/idiomes/es.min.js',
  './fonts/inter-latin-5.woff2',
  './fonts/inter-latin-ext-4.woff2',
  './fonts/barlow-condensed-latin-1.woff2',
  './fonts/barlow-condensed-latin-3.woff2',
  './fonts/barlow-condensed-latin-ext-0.woff2',
  './fonts/barlow-condensed-latin-ext-2.woff2',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
