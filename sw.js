// Only the public, self-contained homepage may be served offline.
const cacheName = 'float-home-v1';
const home = new URL('./', self.registration.scope).href;

async function save(response) {
  if (response.status !== 200 || response.redirected ||
      !response.headers.get('Content-Type')?.includes('text/html')) return;
  const html = await response.clone().text();
  if (!html.includes('<meta name="float-preview" content="1">') ||
      !html.trimEnd().endsWith('</html>')) return;
  const cache = await caches.open(cacheName);
  await cache.put(home, response);
}

self.addEventListener('install', event => {
  event.waitUntil(fetch(home).then(save));
});
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  url.hash = '';
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      (url.href !== home && url.href !== home + 'index.html')) return;

  const network = fetch(request);
  event.waitUntil(network.then(response => save(response.clone())).catch(() => {}));
  event.respondWith(network.catch(async error => {
    const copy = await caches.match(home, {cacheName});
    if (copy) return copy;
    throw error;
  }));
});
