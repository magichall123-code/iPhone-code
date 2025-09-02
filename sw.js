self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('app-cache-v3').then(cache => {
      return cache.addAll(['./', './index.html', './icon.png', './wallpaper.png']);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
