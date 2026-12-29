const C = "bsfuel-v24";
const PRECACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./photo.js",
  "./usda.js",
  "./nav.js",
  "./help.js",
  "./dropdown.js",
  "./manifest.webmanifest",
  "./privacy.html",
  "./icons/favicon.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png"
];

const NO_CACHE_HOSTS = [
  "openfoodfacts.org",
  "huggingface.co",
  "hf.co",
  "api.nal.usda.gov"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(C)
      .then(c => c.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith("bsfuel-") && k !== C).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  let host = "";
  try { host = new URL(e.request.url).hostname; } catch (err) {}
  if (NO_CACHE_HOSTS.some(h => host === h || host.endsWith("." + h))) {
    return;
  }
  e.respondWith(
    caches.open(C).then(async c => {
      const hit = await c.match(e.request);
      const net = fetch(e.request).then(r => {
        if (r.ok || r.type === "opaque") c.put(e.request, r.clone());
        return r;
      });
      if (hit) {
        e.waitUntil(net.catch(() => {}));
        return hit;
      }
      return net;
    })
  );
});

self.addEventListener("message", e => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
