const cacheName='lunedex-assets-2b'
const files=['./','index.html','style.css?v=2','dex.js','app.js?v=2','sky.svg','icon.svg','touch.png','manifest.webmanifest','1.jpg','2.jpg','3.jpg','4.jpg','5.jpg','6.jpg','7.jpg','8.jpg','9.jpg','10.jpg','11.jpg','12.jpg','13.png','14.jpg','15.jpg','16.jpg','17.jpg','18.jpg','19.jpg','20.jpg','21.jpg','22.jpg','23.jpg','24.jpg','25.png','133.jpg','151.png','196.png','197.png','700.jpg']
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
