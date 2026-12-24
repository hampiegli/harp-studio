// Harp-Studio: Updates werden erst nach Bestätigung in der App aktiv.
const V = '2026-12-24c', C = 'harp-studio-' + V;
const FILES = ['./', 'index.html', 'lame.min.js', 'jszip.min.js', 'soundtouch.js', 'archivo.woff2', 'alfa-slab-one.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'apple-touch-icon.png', 'favicon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  if (!self.registration.active) self.skipWaiting();
});
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('harp-studio') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || /\/(version\.json|sw\.js)$/.test(u.pathname)) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))));
});
