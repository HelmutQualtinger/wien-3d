/* Keeps the installed app usable without a network. Own files: network first, so that a new version arrives with the next start; three.js (fixed version): cache first.
 * Everything else (radio, video, weather, counter) goes past the cache. */
const CACHE = 'wien3d-1', CDN = 'https://unpkg.com/three@0.160.0/';
const OWN = ['wien.html', 'app.html', 'manifest.webmanifest', 'i18n.js', 'rider_data.js', 'horse_data.js', 'stars_data.js', 'milkyway_data.js', 'messier_images.js', 'messier_photo_urls.js', 'donauwalzer.mp3',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const LIB = ['build/three.module.js', 'examples/jsm/loaders/GLTFLoader.js', 'examples/jsm/libs/meshopt_decoder.module.js', 'examples/jsm/utils/SkeletonUtils.js', 'examples/jsm/utils/BufferGeometryUtils.js'].map(f => CDN + f);
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll([...OWN, ...LIB])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('wien3d-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, url = new URL(q.url), lib = q.url.startsWith(CDN), name = url.pathname.slice(new URL(self.registration.scope).pathname.length) || 'wien.html';
  if (q.method !== 'GET' || !lib && !(url.origin === location.origin && OWN.includes(name))) return;
  const key = lib ? q.url : name;                                    // without ?ride=... and the like
  e.respondWith(caches.open(CACHE).then(async c => {
    const kept = await c.match(key);
    if (lib && kept) return kept;
    try { const r = await fetch(q); if (r.ok) c.put(key, r.clone()); return r; }
    catch (err) { if (kept) return kept; throw err; }
  }));
});
