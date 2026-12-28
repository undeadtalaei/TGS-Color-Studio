const CACHE_NAME = "tgs-color-studio-v4.9.0";
const RUNTIME_CACHE = "tgs-runtime-v4.9.0";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // Cache-First for immutable external Fonts & Lottie-Web CDN
  const isRuntimeCdn =
    url.hostname.includes("fonts.googleapis.com") ||
    url.hostname.includes("fonts.gstatic.com") ||
    url.pathname.includes("lottie.min.js");

  if (isRuntimeCdn) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then((cache) =>
        cache.match(event.request).then((cached) => {
          if (cached) return cached;
          return fetch(event.request)
            .then((resp) => {
              if (resp && (resp.status === 200 || resp.type === "opaque")) {
                cache.put(event.request, resp.clone());
              }
              return resp;
            })
            .catch(() => cached);
        })
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Network-First for HTML & App Shell -> Always delivers latest release on reload, with offline cache fallback
  const isHtmlNav =
    event.request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html");

  if (isHtmlNav) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        fetch(event.request)
          .then((resp) => {
            if (resp && resp.status === 200) {
              cache.put("./index.html", resp.clone());
            }
            return resp;
          })
          .catch(() => cache.match("./index.html") || cache.match(event.request, { ignoreSearch: true }))
      )
    );
    return;
  }

  // Stale-While-Revalidate for local static assets (manifest, icons)
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request, { ignoreSearch: true }).then((cached) => {
        const networkPromise = fetch(event.request)
          .then((resp) => {
            if (resp && resp.status === 200) {
              cache.put(event.request, resp.clone());
            }
            return resp;
          })
          .catch(() => null);
        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        return networkPromise;
      })
    )
  );
});
