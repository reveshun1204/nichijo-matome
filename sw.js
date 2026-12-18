/* Nichijo Matome prototype service worker v15 */
const CACHE = "nichijo-prototype-v15";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon.png", "./icon-192.png", "./apple-touch-icon.png"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; /* weather etc: network only */
  const isScene = url.pathname.includes("/scenes/");
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (isScene && cached) return cached; /* scenes: cache-first */
      const network = fetch(event.request).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(event.request, copy)); }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
