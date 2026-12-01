# Service worker lifecycle and offline example

A service worker is a browser-managed, event-driven JavaScript worker that runs separately from a web page. It can intercept requests for pages it controls and choose responses, including cached responses when the network fails. It has no direct DOM access and is not continuously running.

This single-page example shows registration, installation, activation and network-first navigation handling. Caching and offline behavior happen because of the code, not automatically.

## Asset caching practice project

The [serviceWorker practice project](examples/serviceWorker/README.md) includes the original HTML, CSS, JavaScript, worker and image from the local practice folder. It demonstrates precaching multiple assets and starting runtime cache writes, with run instructions and code limitations documented alongside the unchanged source.

## Registration and events

| Step or event | Meaning | What this example does |
| --- | --- | --- |
| Register | The page asks the browser to register a worker script | Registers sw.js |
| Install | Prepare a new worker version | Saves index.html in a named cache |
| Waiting | An updated worker normally waits while the old one controls pages | Keeps the default waiting behavior |
| Activate | Finish preparing the worker as it becomes active | Removes this demo's obsolete caches |
| Fetch | Handle individual requests, not a lifecycle stage | Tries the network and falls back to the saved page on network failure |

Install and activate are lifecycle events. Fetch is a functional request event, not a third lifecycle stage. The full worker state sequence can include installing, installed, activating, activated and redundant; an installed update may occupy the registration's waiting slot.

## Explain the example aloud

1. The page registers the worker. This introduces the script to the browser.
2. During install, the worker saves a copy of the page. The browser waits for that preparation; if the save rejects, installation fails.
3. An updated worker normally waits until the old worker no longer controls pages. The first worker can activate without waiting for an older version.
4. During activate, the worker removes only older caches belonging to this example.
5. Once a page is controlled, the fetch handler can answer its navigation requests. Here it tries the network first. If that request fails, it returns the saved page.

Memory rule: registration introduces it, installation prepares it, activation finishes setup, and fetch handling answers requests.

## Important functions

- `event.waitUntil(promise)` extends the event's lifetime for asynchronous work. During install it also makes that preparation part of installation success.
- `event.respondWith(promise)` supplies the response for an intercepted request. Here it is called immediately inside the fetch handler.
- `caches.open(name)` opens or creates a named Cache Storage cache.
- `cache.add(url)` fetches and saves a resource. A failed fetch or unsuccessful HTTP response rejects this operation.
- `cache.match(url)` looks up a previously saved response.
- `fetch(request)` attempts the network request. HTTP statuses such as 404 do not make its promise reject.

## Runnable files

- [index.html](examples/offline-page/index.html)
- [sw.js](examples/offline-page/sw.js)

Run from the repository root:

```bash
python3 -m http.server 3004 --directory SystemDesign/service-workers/examples/offline-page
```

Open [the local example](http://localhost:3004/index.html). Do not open the HTML as a file URL: service workers need a secure context, such as HTTPS or localhost.

### index.html

Registration runs in the page, where DOM access is available.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Offline Practice</title>
</head>
<body>
  <h1>This page can open offline!</h1>
  <p>The service worker saves a copy of this page.</p>
  <p id="status">Preparing offline support...</p>

  <script>
    async function registerWorker() {
      const status = document.querySelector("#status");

      if (!("serviceWorker" in navigator)) {
        status.textContent = "Service workers are not supported.";
        return;
      }

      try {
        await navigator.serviceWorker.register("./sw.js");
        await navigator.serviceWorker.ready;

        status.textContent = navigator.serviceWorker.controller
          ? "This page is controlled by a service worker."
          : "Worker ready. Reload once to let it control this page.";
      } catch (error) {
        status.textContent = "Service worker setup failed.";
        console.error(error);
      }
    }

    registerWorker();
  </script>
</body>
</html>
```

### sw.js

The service worker manages the cache and navigation responses without touching the DOM.

```js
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
```

## Test offline behavior

1. Open the local example while online.
2. Wait until it says the worker is ready.
3. Reload once and confirm it says the page is controlled.
4. In browser developer tools, select Network > Offline.
5. Reload again. The saved page should appear.
6. Restore normal networking afterward.

This is real browser caching, not a delayed simulation. On the first visit, registration does not automatically take control of the already-open page. This demo deliberately keeps that default behavior and asks you to reload.

## Test an update

1. Stay online, change the worker's cache name from offline-page-demo-v1 to offline-page-demo-v2 and save sw.js.
2. Reload so the browser checks the worker script for an update.
3. The new version installs its cache, then normally waits while tabs still use the old worker.
4. Close tabs controlled by the old worker. When the new version activates, its handler removes the demo's older caches.
5. Reopen the page to use the new version.

This example does not force activation with skipWaiting or take over existing uncontrolled pages with clients.claim.

## Scope and limitations

- The cache contains one HTML page, including its inline registration script.
- Only navigation requests are handled. This is not a general multi-page routing strategy.
- Online responses are not written back into the cache; the offline copy is the one saved at install time.
- No offline API data or form-submission queue is implemented. Such features need additional storage and synchronization logic.
- The fallback handles rejected network requests. To fall back on selected HTTP error statuses, check the response status explicitly.
- Cache Storage is local browser storage, not a permanent backup.
- Registering a worker does not mean it is already active or controlling the current page.
- Activating a new worker is distinct from starting its JavaScript execution after the browser previously stopped it.
- To update the UI after a worker event, send a message to a controlled page; page code updates the DOM.

## Interview revision

**What problem does a service worker solve?**

It lets an application intercept requests and implement response strategies, including reliable offline fallbacks when suitable data has been saved.

**What do you do during install versus activate?**

During install, prepare a new version, often by precaching essentials. During activate, finish setup, often by removing obsolete caches.

**Does it cache every request automatically?**

No. The application chooses what to cache and when to serve it.

**Does fetch only run offline?**

No. A fetch handler can run for eligible requests while online or offline. The strategy decides what happens.

## References

- [MDN service worker guide](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers)
- [W3C Service Workers specification](https://www.w3.org/TR/service-workers/)
