const CACHE_NAME = "offline-page-demo-v1";
const PAGE_URL = new URL("./index.html", self.location.href).href;

// INSTALL: save the page before installation finishes.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.add(PAGE_URL))
  );
});

// ACTIVATE: remove only older caches belonging to this demo.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter(
            (name) =>
              name.startsWith("offline-page-demo-") &&
              name !== CACHE_NAME
          )
          .map((name) => caches.delete(name))
      )
    )
  );
});

// FETCH: answer page navigations using network first.
self.addEventListener("fetch", (event) => {
  // Leave images, scripts, API requests, etc. alone.
  if (event.request.mode !== "navigate") return;

  event.respondWith(
    fetch(event.request).catch(async () => {
      const cache = await caches.open(CACHE_NAME);
      const savedPage = await cache.match(PAGE_URL);

      return savedPage || new Response("Offline page unavailable", {
        status: 503,
        headers: { "Content-Type": "text/plain" }
      });
    })
  );
});
