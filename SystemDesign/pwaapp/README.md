# PWA manifest practice project

This project adds a web app manifest to a simple HTML page. It is an unchanged snapshot of the local pwaapp folder, including all six original source and asset files.

The page can be served for practice, but the snapshot has missing and mismatched resources described below. It should not be treated as a verified installable or offline-ready PWA.

## PWA definition

A Progressive Web App uses web technologies while offering app-like experiences where supported. Installation metadata comes from the manifest; offline behavior requires separate implementation, commonly using a service worker and caching. A manifest alone does not make every feature work.

For example, a food-ordering app might launch from a home-screen icon and show a saved menu offline. Confirming an order still requires the server; queueing an offline order for later submission needs additional application logic.

## Files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Links the stylesheet, manifest, image and registration script |
| [index.css](index.css) | Uses the JPEG as the background |
| [index.js](index.js) | Attempts to register serviceWorker.js |
| [manifest.json](manifest.json) | Declares app name, icons, launch URL, scope and display settings |
| [kittu.jpg](kittu.jpg) | Original 700 by 350 JPEG image |
| [package.json](package.json) | Metadata; the test script is a placeholder |

## Run the page

From the notes repository root:

```bash
python3 -m http.server 3007 --directory SystemDesign/pwaapp
```

Open [the local page](http://localhost:3007/index.html).

No npm installation is needed. This is a browser project, not a Node server. The provided npm test script intentionally exits with an error and is not an automated test suite.

## Manifest fields in this project

| Field | Current value or purpose |
| --- | --- |
| name | First PWA |
| short_name | FPWA |
| display | standalone requests a separate app-style window when supported and installed |
| orientation | portrait |
| lang | en-US |
| theme_color | #2196f3 |
| background_color | #2196f3 |
| scope | /, the origin root rather than just this project folder |
| start_url | /offline/demo, the requested launch path |
| icons | All entries point to kittu.jpg |

Manifest scope describes the app's navigation scope. It is not the same as the service worker registration's scope.

## Known issues in the unchanged source

1. **Missing worker:** index.js registers serviceWorker.js, but that file is not present in this folder. On a fresh static origin, registration will fail; this project does not provide its own offline caching.
2. **Missing launch route:** start_url is /offline/demo, but the folder contains no such page and the simple static server does not provide that route.
3. **Icon metadata mismatch:** kittu.jpg is a 700 by 350 JPEG. The manifest declares it as an icon file and PNG files at several sizes, including 192 by 192 and 512 by 512. Supply real suitable assets and correct their type and sizes before relying on these declarations.
4. **Deployment paths:** scope and start_url are origin-root paths. Review them before deploying under a subfolder such as a GitHub Pages repository path.
5. **No complete PWA verification:** installation behavior varies by browser and platform. This snapshot has not been verified for installation, offline use or background operation.

These issues are documented rather than silently changing the original code or copying in an unrelated worker.

## Inspect while learning

1. Serve the page at the address above.
2. Inspect Application > Manifest in browser developer tools.
3. Compare each icon declaration with the actual image file.
4. Check the console or Service Workers panel for the missing worker registration.
5. Open /offline/demo on this dedicated local server to see the missing launch route.

Do not interpret the displayed page or manifest presence as proof that offline behavior or installation works.

## Related notes

- [Service worker lifecycle and offline example](../service-workers/README.md)
- [Original serviceWorker practice project](../service-workers/examples/serviceWorker/README.md)
- [All System Design notes](../README.md)
- [MDN Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
