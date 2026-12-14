
const CACHE_NAME = "green-plate-v2";
const APP_BASE = self.registration.scope;

const SHELL_FILES = [
  APP_BASE,
  new URL("index.html", APP_BASE).href,
  new URL("manifest.json", APP_BASE).href,
  new URL("menu.json", APP_BASE).href,
  new URL("icons/icon-192.png", APP_BASE).href,
  new URL("icons/icon-512.png", APP_BASE).href
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedFile) => {
      if (cachedFile) return cachedFile;

      return fetch(event.request)
        .then((response) => {
          if (
            response.ok &&
            new URL(event.request.url).origin === location.origin
          ) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, copy);
            });
          }
          return response;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match(
              new URL("index.html", APP_BASE).href
            );
          }
        });
    })
  );
});
