const C='hutan-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','./index.html','./manifest.webmanifest','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js']).catch(function(){})}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){const u=e.request.url;if(e.request.method!=='GET'||u.indexOf('script.google')>=0)return;
 if(u.indexOf('cdnjs.cloudflare.com')>=0||u.indexOf('cdn.jsdelivr.net')>=0){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){const cp=n.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return n})}));return}
 e.respondWith(fetch(e.request).then(function(n){const cp=n.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return n}).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('./index.html')})}))});
