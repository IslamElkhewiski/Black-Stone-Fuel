const C = "bsfuel-0.1.10";
const PRECACHE = [
  "./",
  "./index.html",
  "./style.css?r=9",
  "./app.js?r=9",
  "./reset.js?r=9",
  "./report.js?r=9",
  "./us-menus.js?r=9",
  "./recover.js?r=9",
  "./photo.js?r=9",
  "./usda.js?r=9",
  "./nav.js?r=9",
  "./help.js?r=9",
  "./dropdown.js?r=9",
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
  "api.nal.usda.gov",
  "generativelanguage.googleapis.com"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(C)
      .then(async c => {
        await c.addAll(PRECACHE.map(u => new Request(u, { cache: "reload" })));
        await c.add("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js").catch(() => {});
      })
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
  if (e.request.url.includes("sw.js?t=")) return;
  let host = "";
  try { host = new URL(e.request.url).hostname; } catch (err) {}
  if (NO_CACHE_HOSTS.some(h => host === h || host.endsWith("." + h))) {
    return;
  }
  e.respondWith((async () => {
    const own = new URL(e.request.url).origin === self.location.origin;
    if (own) {
      const good = await caches.open("bsgood");
      if (await good.match("./__rollback")) {
        const old = await good.match(e.request, { ignoreSearch: true });
        if (old) return old;
      }
    }
    // Cache first: one version's files never mix with another's
    const c = await caches.open(C);
    const hit = await c.match(e.request);
    if (hit) return hit;
    const r = await fetch(e.request, own ? { cache: "no-cache" } : undefined);
    if (r.ok || r.type === "opaque") e.waitUntil(c.put(e.request, r.clone()));
    return r;
  })());
});

self.addEventListener("message", e => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
