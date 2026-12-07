'use strict';
const PREFIX='btg-upper-cockup-'+new URL(self.registration.scope).pathname+'-';
const CACHE=PREFIX+'0.0.2';
const ASSETS=['./','index.html','style.css?v=0.0.2','catalogue.js','app.js?v=0.0.2','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url),scope=new URL(self.registration.scope);if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;if(url.pathname===new URL('version.json',scope).pathname)return;event.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(req);if(r.ok&&r.type==='basic')await c.put(req,r.clone());return r;}catch(e){return (await c.match(req))||(req.mode==='navigate'?await c.match(new URL('index.html',scope).href):undefined)||Response.error();}})());});
