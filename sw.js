// Sayfa: önce internet (yeni sürüm hemen gelsin), 3 saniyede gelmezse ya da bağlantı yoksa saklanan kopya.
// Ses ve kart dosyaları: saklanan kopya varsa hiç indirilmez. Bot sesleri burada yok, sayfa onları sonra sırayla indirir.
const C = 'kiraathane-1', FILES = ['./', 'batak.html', 'pisti.html', 'blof.html', 'king.html', 'tavla.html', 'elli.html', 'okey.html', 'yuzbir.html', 'dost.html', 'dama.html', 'dama/ak.webp', 'dama/kara.webp', 'ortak.js?16', 'ortak.css?8', 'manifest.webmanifest', 'aslar-192.png', 'sesler/kart.js', 'sesler/tavla.mp3?2', 'sesler/tas.mp3?1', 'okey/taslar.webp?3', 'okey/yan.js?2', 'okey/tas.js?4', 'okey/tas.css?4', 'okey/raf.webp?2', 'okey/desen.webp', 'okey/gobek.webp',
  ...['cerceve', 'zemin', 'acik', 'koyu', 'ak0', 'ak1', 'ak2', 'kara0', 'kara1', 'kara2', 'z1', 'z2', 'z3', 'z4', 'z5', 'z6'].map(n => `tavla/${n}.webp`),
  ...[0, 1, 2, 3].flatMap(s => [11, 12, 13].map(r => `kartlar/${s}${r}.svg`))];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(async c => { for (const f of FILES) await c.add(f); }).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(a => Promise.all(a.filter(k => /^(batak|kiraathane)-/.test(k) && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const sabit = /\/(sesler|kartlar|tavla|okey|dama)\/|\/ortak\./.test(e.request.url);
  const saved = () => caches.open(C).then(c => c.match(e.request, { ignoreSearch: !sabit }));
  const load = () => fetch(e.request).then(async r => {
    if (r.status === 200) { const copy = r.clone(); await (await caches.open(C)).put(e.request, copy); }
    return r;
  });
  if (sabit) return e.respondWith(saved().then(r => r || load()));
  const net = load();
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(r => setTimeout(r, 3000)).then(saved).then(r => r || net);
  e.respondWith(Promise.race([net, slow]).catch(async () => (await saved()) || Response.error()));
});
