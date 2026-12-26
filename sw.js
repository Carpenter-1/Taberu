const CACHE_NAME = 'taberu-cache-v2';

// オフラインでも動かしたいファイルの一覧
const URLS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './pantrynutri_foods.json',
  './tailwindcss.js',
  './icon-192.png',
  './icon-512.png'
  // ※ CSSやJSファイルが別にある場合はここに追加（例: './style.css', './app.js'）
];

// インストール時にファイルをキャッシュする
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(URLS_TO_CACHE);
    })
  );
});

// 古いキャッシュを削除する
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// リクエスト時にキャッシュがあればそれを返し、なければネットワークから取得する
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
