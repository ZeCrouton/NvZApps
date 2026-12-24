// Service worker minimal : nécessaire pour que le navigateur propose l'installation.
// Pas de cache : les requêtes passent directement au réseau.
self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  // La page elle-même est toujours revalidée auprès du serveur (pas de vieille copie)
  var options = event.request.mode === 'navigate' ? { cache: 'no-cache' } : undefined;
  event.respondWith(fetch(event.request, options));
});
