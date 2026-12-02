const CACHE = 'lawyer-forms-v1.8.0';
const FILES = ['./', 'index.html', 'app.js', 'templates.js', 'docx.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'logo.png', 'logo2.png',
  'fonts/noto-naskh-arabic-arabic-400-normal.woff2', 'fonts/noto-naskh-arabic-arabic-700-normal.woff2',
  'fonts/noto-naskh-arabic-latin-400-normal.woff2', 'fonts/noto-naskh-arabic-latin-700-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;   // لا تخزّن طلبات العدّاد أو أي موقع خارجي
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('index.html'))));
});
// sw.js itself is always checked against the server (updateViaCache: 'none'); a new CACHE name = new version
