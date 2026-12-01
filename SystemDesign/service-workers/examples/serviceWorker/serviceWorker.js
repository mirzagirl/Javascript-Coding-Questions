// Lifescylce Events of Service Worker:
// InstallEvent, 
// ActivateEvent, 
// FetchEvent,
// MessageEvent, 
// PushEvent, 
// SyncEvent, 
// NotificationEvent
const CACHE_FILES = [
    './index.html',
    './index.css',
    './index.js',
    './kittu.jpg'
];

// cache name is demo-v1, you can give any name to the cache storage.
// try new version of the service worker by changing the cache name to demo-v2, demo-v3, etc. 
// This will force the browser to fetch the updated service worker and update the cache accordingly.
const CACHE_VERSION_1 = 'v1'; // cache version is v1, you can give any name to the cache version.
const CACHE_NAME = `demo-${CACHE_VERSION_1}`;


self.addEventListener('install', (event) => {
    // Perform any necessary installation tasks here, such as caching resources
    // happens when the service worker is installed for the first time 
    // or when a new version is available when page is refreshed.
    // caches is small db for you to store the files that you want to cache for offline use.
    console.log('Service Worker: Installed');
    event.waitUntil( // waitUntil is used to tell the browser that the install
         //  event is not finished until the promise passed to waitUntil is resolved.
        // table name is demo-v1, you can give any name to the cache storage.
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(CACHE_FILES); // addAll is used to add multiple files to the cache storage.
        })
    );
});

self.addEventListener('activate', (event) => {
    // Perform any necessary cleanup or initialization tasks here
    console.log('Service Worker: Activated');
    //cleanup old caches if any, when a new version of the service worker is activated.
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) { // if the cache name is not the current cache name, then delete the old cache storage.
                        // in this case the promise will rechived the empty array and the waitUntil will be resolved and the service worker will be activated.
                        console.log('Service Worker: Clearing Old Cache', cacheName);
                        return caches.delete(cacheName); // delete the old cache storage.
                    }
                })
            );
        })
    );
});


self.addEventListener('fetch', (event) => {
    // everytime a network request is made, the fetch event is triggered.
    // You can intercept network requests here and respond with cached resources or custom responses
    console.log('Service Worker: Fetching', event.request.url);

    // bad way to handle bcz it will always fetch from cache and never go to 
    // network even if the file is updated in the server.
    // event.respondWith(
    //     caches.match(event.request)
    //         .then((response) => {
    //             if (response) {
    //                 return response; // Serve the cached resource if available
    //             }
    //             return fetch(event.request); // Fetch from network if not in cache
    //         })
    // );
    // right way to hanle is first fetch from network and if it fails then fetch from cache.
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                // If the request is successful, clone the response and store it in the cache
                const responseClone = response.clone();
                caches.open(CACHE_NAME).then((cache) => {
                    cache.put(event.request, responseClone);
                });
                return response; // Return the network response
            })
            .catch(() => {
                // If the network request fails, try to serve from cache
                return caches.match(event.request); // cache as a fallback if network fails
            })
    );
});

// 1.
// In offline-first approach, we can cache the files during the installation of the service worker.
// In cache storage, we can store the files that we want to cache for offline use. 
// This can include HTML, CSS, JavaScript, images, and other assets. When the service worker is installed,
// we can open a cache and add the desired files to it. Then, when a fetch event occurs, we can check if the
// requested resource is in the cache and serve it from there if available.


// 2.
// If offline then the service worker will serve the cached files instead of making a network request.


// 3. sometimes service worker may not work properly due to caching issues. In such cases, you can try the following steps to resolve the problem:
// add  update on reload in the service worker file. This will force the browser to fetch the updated service worker and update the cache accordingly.
// clear the cache storage in the browser's developer tools. This will remove any outdated cached files and allow the service worker to fetch fresh resources from the network.


//4 . tesing service worker in localhost:
// 1. Open your web application in a browser that supports service workers (e.g., Chrome, Firefox).
// 2. Open the browser's developer tools (usually by right-clicking on the page and selecting "Inspect" or pressing F12).
// 3. Go to the "Application" or "Storage" tab in the developer tools.
// 4. Look for the "Service Workers" section. You should see your registered service worker listed there.
// 5. Check the "Offline" checkbox to simulate offline mode.
// 6. Refresh the page, and you should see that the service worker is serving cached files instead of making network requests.
// try to delte the image from the server and refresh the page, you 
// should see that the service worker is still serving the cached image instead of showing a broken image icon and vice versa, if you update the image in the server and refresh the page, you should see that th
// e service worker is still serving the cached image instead of showing the updated image. This is because the service worker is serving the cached version of the image, which is stored in the cache storage. To see the updated image, you can either clear the cache storage or unregister the service worker and then refresh the page to fetch the updated image from the server.




