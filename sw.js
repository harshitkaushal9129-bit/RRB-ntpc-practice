const CACHE = 'ntpc-v8';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'pro.js', 'pro2.js', 'fire.js', 'exam.js', 'exam.css', 'fig1.svg', 'fig2.svg', 'fig3.svg',  'questions.json', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
