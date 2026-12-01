# Service worker asset caching practice

This project registers a service worker, precaches an HTML page, CSS, JavaScript and an image, and uses a network-first strategy with a cache fallback.

The six original files are preserved unchanged from the local serviceWorker practice folder. The explanations below distinguish the actual behavior from some simplified comments in the source.

## Files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page loading the stylesheet, image and registration script |
| [index.css](index.css) | Uses the image as the page background |
| [index.js](index.js) | Registers the worker with scope ./ |
| [serviceWorker.js](serviceWorker.js) | Installation, cache cleanup and request handling |
| [kittu.jpg](kittu.jpg) | Image displayed by the page and background |
| [package.json](package.json) | Project metadata; its test script is a placeholder |

## Run

From the notes repository root:

```bash
python3 -m http.server 3006 --directory SystemDesign/service-workers/examples/serviceWorker
```

Open [the practice page](http://localhost:3006/index.html).

No npm installation is needed. This is a browser project, not a Node server. Do not run index.js directly with Node. Its package.json does not provide a working automated test suite.

Use a dedicated localhost origin for this example. Its activation handler deletes every named Cache Storage cache on that origin except its current cache, not only caches belonging to this project.

## Follow the code

1. The page loads index.js, which registers serviceWorker.js.
2. Install opens demo-v1 and adds the four paths listed in CACHE_FILES.
3. Activate removes caches whose names differ from the current name.
4. Once controlling the page, the worker intercepts eligible requests.
5. Fetch tries the network first. It clones network responses and starts saving them to the cache.
6. If the network promise rejects, it looks for a saved response using caches.match.

This example caches the image and external CSS and JavaScript, unlike the separate [single HTML page demo](../offline-page/index.html).

## Test offline

1. Open the page online at /index.html.
2. In browser developer tools, confirm that the worker is activated and demo-v1 contains all four precached resources.
3. Reload once so the page is controlled by the worker.
4. Select Offline in the Network panel and reload again.
5. Inspect the page and image, then restore normal networking.

Use /index.html explicitly: that path is precached, whereas the root / path is not in CACHE_FILES. Registration success alone does not prove that installation finished or that the current page is controlled.

## Test an update

Edit CACHE_VERSION_1 from v1 to v2 in serviceWorker.js and save it. Reload online so the browser checks for the changed worker script. The new version normally waits while the old worker still controls open pages. Close those pages so the new worker can activate, then reopen the app.

Changing the cache name does not push an update to an already-open browser by itself. This project does not call skipWaiting or clients.claim.

## Learning limitations

- Install and activate are lifecycle events; fetch, message, push and sync are other events, not sequential lifecycle stages.
- A site can have multiple registrations with different scopes and an active worker in each registration. A given page has at most one controlling worker.
- Cache-first is not universally bad and network-first is not universally right; choose a strategy for the resource and freshness requirements.
- A 404 or 500 HTTP response does not make fetch reject. Deleting an image from the server normally returns an HTTP error rather than activating this catch fallback.
- The fetch handler does not filter to GET requests or successful responses before attempting cache writes. Cache Storage cannot store POST request keys.
- Runtime cache writes are not awaited or attached to event.waitUntil, so their completion is not guaranteed by this code.
- When offline and no cache entry matches, there is no explicit fallback Response.
- The broad cache cleanup should be narrowed to project-owned names before sharing an origin with other examples.
- A network-first call to fetch can still be served through normal HTTP caching. It does not inherently bypass that separate cache.

The source remains a learning snapshot; these limitations are documented rather than silently rewritten.

## Related notes

- [Service worker lifecycle and offline explanation](../../README.md)
- [All System Design notes](../../../README.md)
