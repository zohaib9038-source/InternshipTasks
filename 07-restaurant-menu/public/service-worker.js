const CACHE_NAME = "green-plate-react-v1";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/assets/app.js",
  "/assets/style.css",
  "/menu.json",
  "/images/burger.svg",
  "/images/pizza.svg",
  "/images/biryani.svg",
  "/images/karahi.svg",
  "/images/cake.svg",
  "/images/icecream.svg"
];

// Cache the app files when the service worker is installed
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

// Delete old versions of this app's cache
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Use cached files when offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedFile) => {
      if (cachedFile) return cachedFile;

      return fetch(event.request).then((response) => {
        if (
          response.ok &&
          new URL(event.request.url).origin === self.location.origin
        ) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, copy);
          });
        }
        return response;
      }).catch(() => {
        if (event.request.mode === "navigate") {
          return caches.match("/index.html");
        }
      });
    })
  );
});
