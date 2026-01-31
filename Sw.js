const cacheName = 'anime-world-v1';
const assets = [
  './',
  './index.html',
  './manifest.json',
  './icon.jpg'
];

// تثبيت السيرفس وركر وحفظ الملفات في ذاكرة الهاتف
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// تشغيل التطبيق حتى بدون إنترنت
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});
