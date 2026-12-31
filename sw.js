// Kill switch for the old next-pwa service worker.
//
// The Next.js app registered /sw.js and precached its pages, so returning
// visitors could keep seeing the old app from cache. Browsers re-check /sw.js
// on navigation; when they fetch this file it replaces the old worker, deletes
// every cache, unregisters itself and reloads open tabs onto the static page.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
    event.waitUntil(
        (async () => {
            const keys = await caches.keys();
            await Promise.all(keys.map((key) => caches.delete(key)));
            await self.registration.unregister();
            const clients = await self.clients.matchAll({ type: "window" });
            clients.forEach((client) => client.navigate(client.url));
        })(),
    );
});
