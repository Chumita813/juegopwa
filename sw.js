const CACHE_NAME = 'mipwa-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './script.js',
  './icon-192.png'
];

// Instalar el Service Worker y guardar en caché
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Responder desde el caché si no hay conexión
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});