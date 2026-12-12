// Only the game is cached. This worker is registered below /marea/.
const version = 'marea-1.0.0-r1'
const files = [
  './',
  './index.html',
  './style.css',
  './game.js',
  './manifest.webmanifest',
  ...[
    'icon-192.png',
    'icon-512.png',
    'sun.svg',
    'day.webp',
    'night.webp',
    'rooms.webp',
    'tall.webp',
    'late.webp',
    'materials.webp',
    'cormorant-garamond-latin-600-normal.woff2',
    'cormorant-garamond-latin-ext-600-normal.woff2',
    'manrope-latin-wght-normal.woff2',
    'manrope-latin-ext-wght-normal.woff2',
  ].map((name) => './assets/' + name),
]
const urls = new Set(files.map((path) => new URL(path, self.registration.scope).href))
self.addEventListener('install', (e) => e.waitUntil(caches.open(version).then((cache) => cache.addAll(files))))
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith('marea-') && name !== version) await caches.delete(name)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET') return
  url.search = ''
  if (!urls.has(url.href)) return
  e.respondWith(caches.open(version).then(async (cache) => (await cache.match(url.href)) || fetch(e.request)))
})
