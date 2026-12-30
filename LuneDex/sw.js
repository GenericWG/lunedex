const cacheName='lunedex-assets-4'
const files=['./','index.html','style.css?v=3','dex.js','app.js?v=4','sky.svg','icon.svg','touch.png','manifest.webmanifest','gengar.png','clefairy.png','13.png','25.png','151.png','196.png','197.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url)
 if(r.method!=='GET')return
 const remote=u.hostname==='raw.githubusercontent.com'&&u.pathname.startsWith('/PokeAPI/sprites/')
 if(!remote&&u.origin!==self.location.origin)return
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName),hit=await cache.match(r,{ignoreSearch:true})
 if(hit&&remote)return hit
 try{let res=await fetch(r);if(res.ok||res.type==='opaque'){try{await cache.put(r,res.clone())}catch{}return res}return hit||res}
 catch{return hit||(r.mode==='navigate'?await cache.match('index.html'):Response.error())}
 })())
})
