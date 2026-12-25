const C='cazador-v2',A=['./','index.html','estilos.css','jefes.js','app.js','manifest.webmanifest','img/perro.webp','img/av1.webp','img/av2.webp','img/av3.webp','img/av4.webp','img/icono-192.png','img/icono-512.png','img/udp.webp','img/usm.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A).then(()=>c.add('firebase-config.js').catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// primero la red, así los cambios se ven al tiro; sin conexión usa la copia
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
