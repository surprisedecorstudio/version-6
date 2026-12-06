/* Surprise Decor Studio (copy-5) – offline cache: photos and fonts cached on first view; pages fresh when online */
const PREFIX = "sds-copy5-";
const CACHE = PREFIX + "v1";
const CORE = ["./", "style.css?v=1", "app.js?v=1", "data.js?v=1", "i18n.js?v=1", "fonts/fonts.css", "favicon.ico", "icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  // only clear this copy's old caches (other preview copies share the same origin)
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const put = (res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
  if (/\.(webp|jpe?g|png|woff2|ico)$/.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(put)));
  } else {
    e.respondWith(fetch(req).then(put).catch(() => caches.match(req).then((hit) => hit || caches.match("./"))));
  }
});
