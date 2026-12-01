// Developer Mozilla org link -: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers

// check if service workers are supported or not
// service wroker can be multiple in a single application but only one will be active at a time.
// at folder level, we can actvate service worker. if we want to activate service worker for a specific page 
// then we can put the service worker file in that page folder.
// define scope of service worker, 
if(navigator.serviceWorker){
    navigator.serviceWorker.register('serviceWorker.js',{
        // scope is the path where the service worker will be active.
        // if we want to activate service worker for a specific page then we can put the service worker file in that page folder.
        // and scope will be the path of that page folder.
        scope: './'
    })
    .then((reg) => {
        console.log('Service Worker registered successfully.', reg);
    })
    .catch((err) => {
        console.log('Service Worker registration failed.', err);
    });
}
