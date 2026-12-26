// 鏈€灏?Service Worker锛氬彧鍋氬鑸骇缃戠粶浼樺厛 + 绂荤嚎鍏滃簳锛屼繚璇侀〉闈㈠缁堝彇鏈€鏂扮増鏈?self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return
  e.respondWith(fetch(e.request).catch(() => caches.match('/index.html')))
})