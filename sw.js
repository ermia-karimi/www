const CACHE_NAME = 'my-app-cache-v1';
const FILES_TO_CACHE = [
    '/',
    '/index.html',
    '/t1.html',
    '/t2.html',
    '/t3.html',
    '/t4.html',
    '/t5.html',
    '/t6.html',
    '/t7.html',
    '/t8.html',
    '/t9.html',
    '/t10.html',
    '/styles.css',
    '/main.js',
    '/translate.js',
    '/app.js',
    '/app1.js',
    '/app2.js',
    '/app3.js',
    '/app4.js',
    '/app5.js',
    '/app6.js',
    '/app6.js',
    '/app7.js',
    '/app8.js',
    '/app9.js',
    '/ar.json',
    '/cn.json',
    '/de.json',
    '/en.json',
    '/es.json',
    '/fa.json',
    '/fr.json',
    '/ru.json'
];

// نصب Service Worker و کش کردن فایل‌ها
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
    );
    self.skipWaiting(); // برای فعال شدن سریع
});

// فعال شدن SW و حذف کش‌های قدیمی
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.map(key => {
                    if (key !== CACHE_NAME) return caches.delete(key);
                })
            )
        )
    );
    self.clients.claim();
});

// واکشی فایل‌ها از کش یا شبکه
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});
