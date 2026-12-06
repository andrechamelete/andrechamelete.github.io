const C = "treino-v15",
  F = [
    "./",
    "./index.html",
    "./index.css",
    "./script.js",
    "./manifest.webmanifest",
    "./icon.png",
  ];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(C)
      .then((c) => c.addAll(F.map((u) => new Request(u, { cache: "reload" })))),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((k) =>
        Promise.all(
          k
            .filter((x) => x.startsWith("treino-") && x !== C)
            .map((x) => caches.delete(x)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);

// Rede primeiro: com internet, o app sempre pega a versão publicada e atualiza
// a cópia guardada. Sem internet, ou com rede lenta (mais de 3 s), usa a cópia.
const fromNet = (req) =>
  fetch(req, { cache: "no-cache" }).then((r) => {
    if (r.ok) {
      const cp = r.clone();
      caches.open(C).then((c) => c.put(req, cp));
    }
    return r;
  });

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin)
    return;
  e.respondWith(
    (async () => {
      const net = fromNet(req);
      const rapido = await Promise.race([
        net.catch(() => null),
        new Promise((ok) => setTimeout(() => ok(null), 3000)),
      ]);
      if (rapido) return rapido;
      return (
        (await caches.match(req)) ||
        (req.mode === "navigate" && (await caches.match("./index.html"))) ||
        net
      );
    })(),
  );
});
