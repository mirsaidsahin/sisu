// Önce ağ, olmazsa önbellek: güncellemeler hemen görünür, çevrimdışı da çalışır.
// Dosyalar tarayıcının HTTP önbelleğinden değil, her seferinde sunucuyla doğrulanarak alınır (GitHub Pages 10 dk önbellekler).
const CACHE = 'sisu-v14';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './apple-touch-icon.png', './icon-192.png', './icon-512.png', './css/base.css', './css/app.css',
  './js/words.js', './js/words-extra.js', './js/verbs.js', './js/grammar-1.js', './js/grammar-2.js', './js/practice-base.js', './js/practice.js', './js/core.js', './js/sync.js', './js/session.js', './js/plan.js', './js/app.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html'))));
});
