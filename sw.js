// Önce internet (yeni sürüm hemen gelsin), 3 saniyede gelmezse ya da bağlantı yoksa saklanan kopya
const C = 'batak', FILES = ['./', 'manifest.webmanifest', 'simge-192.png', 'simge-512.png', ...['e0', 'e1', 'e2', 'k0', 'k1', 'k2'].map(s => `sesler/${s}.mp3`)];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const saved = () => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }));
  const net = fetch(e.request).then(async r => {
    if (r.ok) { const copy = r.clone(); await (await caches.open(C)).put(e.request, copy); }
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(r => setTimeout(r, 3000)).then(saved).then(r => r || net);
  e.respondWith(Promise.race([net, slow]).catch(async () => (await saved()) || Response.error()));
});
