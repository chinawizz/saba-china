// Saba offline cache — lets the installed app open without internet.
// Bump VERSION whenever you change files so phones pick up the update.
const VERSION = 'saba-v3';
const FILES = ['./', './index.html', './css/style.css', './js/app.js', './data/content.js', './data/legal.js', './manifest.webmanifest', './assets/logo.svg', './assets/ruins.svg'];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
