/* Keeps the whole Bible on the device so it opens without internet. New version = new name, old copy is deleted. */
var NAME = 'bible-v31-83da74f6', FILES = ["read.html", "meta.js", "sync.js", "keys.js", "kb.js", "web.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "b/00.js", "b/01.js", "b/02.js", "b/03.js", "b/04.js", "b/05.js", "b/06.js", "b/07.js", "b/08.js", "b/09.js", "b/10.js", "b/11.js", "b/12.js", "b/13.js", "b/14.js", "b/15.js", "b/16.js", "b/17.js", "b/18.js", "b/19.js", "b/20.js", "b/21.js", "b/22.js", "b/23.js", "b/24.js", "b/25.js", "b/26.js", "b/27.js", "b/28.js", "b/29.js", "b/30.js", "b/31.js", "b/32.js", "b/33.js", "b/34.js", "b/35.js", "b/36.js", "b/37.js", "b/38.js", "b/39.js", "b/40.js", "b/41.js", "b/42.js", "b/43.js", "b/44.js", "b/45.js", "b/46.js", "b/47.js", "b/48.js", "b/49.js", "b/50.js", "b/51.js", "b/52.js", "b/53.js", "b/54.js", "b/55.js", "b/56.js", "b/57.js", "b/58.js", "b/59.js", "b/60.js", "b/61.js", "b/62.js", "b/63.js", "b/64.js", "b/65.js"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NAME).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n.indexOf('bible-') === 0 && n !== NAME; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(NAME).then(function (c) { return c.match(e.request, { ignoreSearch: true }); })
    .then(function (r) { return r || fetch(e.request); }));
});
