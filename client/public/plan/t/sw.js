"use strict";
const C = "kl-1", keep = (q, r) => { if (r && r.ok && r.type === "basic") { const c = r.clone(); caches.open(C).then(x => x.put(q, c)).catch(() => {}); } return r; };
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url); if (q.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/") || !/^\/(plan|start)\/|\.png$/.test(u.pathname) || q.headers.get("range")) return;
  const got = caches.match(q); if (u.searchParams.has("v")) return e.respondWith(got.then(r => r || fetch(q).then(n => keep(q, n))));
  const net = fetch(q).then(r => keep(q, r));
  if (/\.(webp|woff2|png)$/.test(u.pathname)) { net.catch(() => {}); return e.respondWith(got.then(r => r || net)); }
  e.respondWith(got.then(r => r ? Promise.race([net.catch(() => r), new Promise(ok => setTimeout(() => ok(r), 2500))]) : net));
});
