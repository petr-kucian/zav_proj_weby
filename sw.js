const CACHE_NAME = "sporttrack-cache-v1";

const urlsToCache = [
    "/",
    "/index.html",
    "/statistiky.html",
    "/trenink.html",
    "/jidelnicek.html",
    "/zav_projekt.css",
    "/zav_projekt.js",
    "/zav_projekt_trenink.js",
    "/zav_projekt_jidelnicek.js"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});