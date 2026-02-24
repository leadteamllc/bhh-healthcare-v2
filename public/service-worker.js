const CACHE_NAME = 'bhh-healthcare-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/splash.html',
  '/css/main.css',
  '/css/tailwind.css',
  '/assets/js/main.js',
  '/assets/images/303317-1770317004170.png',
  '/assets/images/303320-1770328207936.png',
  '/assets/images/303378-1770330473162.png',
  '/assets/images/303311-1770317765130.png',
  '/assets/images/303273-1770314910425.png',
  '/assets/images/303082-1770314107050.png',
  '/assets/images/303081-1770342172699.png',
  '/assets/images/303384-1770349322079.jpg',
  '/assets/images/7665-1770352595606.jpg',
  '/assets/images/303409-1770352411320.png',
  '/assets/images/303082-1770340618633.png'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        // Clone the request
        const fetchRequest = event.request.clone();

        return fetch(fetchRequest).then((response) => {
          // Check if valid response
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(event.request, responseToCache);
            });

          return response;
        });
      })
      .catch(() => {
        // Return offline page if available
        return caches.match('/index.html');
      })
  );
});