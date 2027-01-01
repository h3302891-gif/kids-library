/* مكتبتي — offline shell */
var SHELL_CACHE = 'mkt-shell-v1';
var IMG_CACHE = 'mkt-img-v1';
var SHELL = ['./', './index.html', './books.js', './manifest.webmanifest',
             './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(SHELL_CACHE).then(function (c) {
      return Promise.all(SHELL.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== SHELL_CACHE && k !== IMG_CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // page navigations: network first, cached shell offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (r) {
        var cp = r.clone();
        caches.open(SHELL_CACHE).then(function (c) { c.put('./index.html', cp); });
        return r;
      }).catch(function () {
        return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
      })
    );
    return;
  }

  // book page images: cache first, then network
  if (/\.(?:webp|png|jpe?g|svg|ico)$/i.test(url.pathname)) {
    e.respondWith(
      caches.open(IMG_CACHE).then(function (c) {
        return c.match(req).then(function (hit) {
          return hit || fetch(req).then(function (r) {
            if (r && r.ok) c.put(req, r.clone());
            return r;
          });
        });
      })
    );
    return;
  }

  // scripts / manifest: network first, cache fallback
  if (/\.(?:js|webmanifest)$/i.test(url.pathname)) {
    e.respondWith(
      fetch(req).then(function (r) {
        var cp = r.clone();
        caches.open(SHELL_CACHE).then(function (c) { c.put(req, cp); });
        return r;
      }).catch(function () { return caches.match(req); })
    );
  }
});
