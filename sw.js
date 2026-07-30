const CACHE = 'grc-v4';
const SHELL = [
  './',
  'index.html',
  'fundamentals.html',
  'risk-management.html',
  'iso27001.html',
  'cyber-essentials.html',
  'pci-dss.html',
  'nist-csf.html',
  'data-protection.html',
  'vendor-management.html',
  'audit.html',
  'interview.html',
  'glossary.html',
  'roadmap.html',
  'styles.css',
  'shared.js',
  'data.js',
  'icon.svg',
  'manifest.json'
].map(p => new URL(p, self.registration.scope).href);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (!res || res.status !== 200) return res;
        caches.open(CACHE).then(c => c.put(e.request, res.clone()));
        return res;
      });
    })
  );
});
