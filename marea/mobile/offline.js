const prefix='pocket-ceo-', version=prefix+'32e54078e38a70'
const url=path=>new URL(path,self.registration.scope).href
const shell=url('index.html')
const files=['index.html','analyst.js','manifest.webmanifest',
  ...['kiyi','havadan','sofra29','karsilama28','gt27','lobi27','resif27'].map(n=>'../preview/'+n+'.jpg'),
  ...['icon-192.png','icon-512.png','sun.svg','day.webp','davet.webp','gece.webp','ani.webp',
  'night.webp','rooms.webp','tall.webp','late.webp','materials.webp',
  ...Array.from({length:10},(_,i)=>'coast/'+i+'.webp'),
  ...['cormorant-garamond-latin-ext-600-normal','cormorant-garamond-latin-600-normal',
     'manrope-latin-ext-wght-normal','manrope-latin-wght-normal'].map(n=>n+'.woff2')].map(n=>'../assets/'+n)
].map(url)
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(version)
  await cache.addAll(files.map(u=>new Request(u,{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return
  const u=new URL(e.request.url)
  u.search=u.hash=''
  const key=u.href===url('./')?shell:u.href
  if(files.includes(key))e.respondWith(caches.open(version).then(async c=>(await c.match(key))||fetch(e.request)))
})
