/* Offline-Betrieb: Die Seite kommt frisch aus dem Netz, sonst aus dem Speicher. Es wird nichts gesendet. */
var V='tz-71e78ae4a6',F=["/", "/a/app.d79d490c66.js", "/a/app.f93fd0df92.css", "/icon-180.png", "/icon-192.png", "/app.webmanifest"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('tz-')===0&&x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin){return}
 if(r.mode==='navigate'){e.respondWith(new Promise(function(ok){var done=false,t=setTimeout(function(){caches.match('/').then(function(c){if(c&&!done){done=true;ok(c)}})},3500);
   fetch(r).then(function(x){clearTimeout(t);if(done){return}if(x&&x.ok){done=true;ok(x)}else{caches.match('/').then(function(c){done=true;ok(c||x)})}},function(){clearTimeout(t);caches.match('/').then(function(c){if(!done){done=true;ok(c||Response.error())}})})}));return}
 e.respondWith(caches.match(r).then(function(c){return c||fetch(r)}))});
