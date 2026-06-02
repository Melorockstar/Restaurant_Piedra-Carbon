const CACHE = 'piedraycarbon-v2';
const URLS = [
  '/',
  '/index.html',
  '/styles.css',
  '/js/utils.js',
  '/js/idb.js',
  '/js/api.js',
  '/js/config.js',
  '/js/menu.js',
  '/js/gallery.js',
  '/js/team.js',
  '/js/admin.js',
  '/js/init.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-solid-900.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/fa-brands-400.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600;700&display=swap'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(URLS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  const valid = [CACHE];
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (!valid.includes(k)) return caches.delete(k);
      }));
    })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  if (req.url.includes('googleapis') || req.url.includes('gstatic') || req.url.includes('cloudflare')) {
    e.respondWith(
      fetch(req).catch(function () {
        return caches.match(req);
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(function (cached) {
      return cached || fetch(req).then(function (res) {
        return caches.open(CACHE).then(function (cache) {
          if (req.url.startsWith(self.location.origin)) {
            cache.put(req, res.clone());
          }
          return res;
        });
      });
    }).catch(function () {
      if (req.url.includes('.svg')) {
        return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#1a1a1a"/><text x="200" y="150" text-anchor="middle" font-size="18" fill="#666" font-family="sans-serif">Sin conexión</text></svg>', { headers: { 'Content-Type': 'image/svg+xml' } });
      }
      return new Response('', { status: 503, statusText: 'Offline' });
    })
  );
});
