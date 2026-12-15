const CACHE_NAME = 'jessica-music-shell-v22';
const SHELL_ASSETS = [
  './',
  './index.html',
  './style.css',
  './chart.js',
  './sora-catalog.js',
  './discover-catalog.js',
  './artists-catalog.js',
  './audio-manifest.js',
  './themes-data.js',
  './ota-sync.js',
  './theme-studio.js',
  './mobile-audio.js',
  './ytmusic.js',
  './spotube.js',
  './app.js',
  './manifest.webmanifest',
  './assets/jessica-icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/jessica.webp',
  './assets/jessica-store-wallpaper.webp',
  './assets/jessica-miniapp.webp',
  './assets/covers.webp',
  './assets/neon-studio.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never intercept /api/ endpoints, Range audio requests, or cross-origin requests
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || req.headers.has('range')) return;
  if (url.pathname === '/JessicaMusic-PC.zip' || url.pathname === '/JessicaMusic-Android.apk') return;
  if (url.pathname.startsWith('/assets/audio/')) return;

  // Network-first for HTML/JS/CSS so updates apply immediately, fallback to cache offline
  if (req.destination === 'document' || req.destination === 'script' || req.destination === 'style') {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Cache-first for static images & icons
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }))
  );
});
