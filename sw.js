// 每日黄历 service worker: lets the app open with no internet.
// When you change any file, bump VERSION so phones pick up the update.
const VERSION = 'huangli-v5';
const CORE = ['./', 'index.html', 'lunar.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'icons/sparkler.svg', 'icons/red_envelope.svg', 'icons/fireworks.svg', 'icons/red_paper_lantern.svg', 'icons/mosque.svg', 'icons/latin_cross.svg',
  'icons/hammer_and_wrench.svg', 'icons/wheel_of_dharma.svg', 'icons/party_popper.svg', 'icons/diya_lamp.svg', 'icons/christmas_tree.svg', 'icons/moon_cake.svg', 'icons/dumpling.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Show the cached copy straight away, refresh the cache in the background.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;
  e.respondWith(
    caches.open(VERSION).then(async cache => {
      const hit = await cache.match(req, { ignoreSearch: url.origin === location.origin });
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
