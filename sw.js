const CACHE_NAME = "tgs-color-studio-v4.18.1";
const RUNTIME_CACHE = "tgs-runtime-v4.18.1";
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
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com" ||
    (url.hostname === "cdnjs.cloudflare.com" && url.pathname.endsWith("/lottie.min.js")) ||
    (url.hostname === "cdn.jsdelivr.net" && url.pathname.endsWith("/lottie.min.js"));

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

  // Always fresh Network-First (bypass HTTP cache) for HTML shell & global-templates.json
  const isFreshAsset =
    event.request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/global-templates.json") ||
    url.pathname.endsWith("/pack-profiles.json");

  if (isFreshAsset) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        fetch(new Request(event.request.url, { cache: "no-store" }))
          .then((resp) => {
            if (resp && resp.status === 200) {
              const key = url.pathname.endsWith("/global-templates.json") ? "./assets/global-templates.json" : url.pathname.endsWith("/pack-profiles.json") ? "./assets/pack-profiles.json" : "./index.html";
              cache.put(key, resp.clone());
            }
            return resp;
          })
          .catch(() => {
            const key = url.pathname.endsWith("/global-templates.json") ? "./assets/global-templates.json" : url.pathname.endsWith("/pack-profiles.json") ? "./assets/pack-profiles.json" : "./index.html";
            return cache.match(key).then((hit) => hit || cache.match(event.request, { ignoreSearch: true }));
          })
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
        return networkPromise.then((resp) => resp || Response.error());
      })
    )
  );
});
