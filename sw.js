var C='pv-v13';
var F=['./','index.html','generator.html','errors.html','spec.html','cheats.html','release.html','about.html','wizard.html','context.html','features.html','projects.html','notes.html','docs.html','learn.html','snippets.html','improve.html','safe.html','icon.html','workflow.html','news.html','favs.html','prompts.js','ideas.js','cheats-data.js','nav-data.js','news-data.js','lib.js','app.js','app.css','theme.css','theme.js','pages.css','bg.js','voice.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){
e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(u).catch(function(){})}))}));
self.skipWaiting()});
self.addEventListener('activate',function(e){
e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));
self.clients.claim()});
self.addEventListener('fetch',function(e){
if(e.request.method!=='GET')return;
if(new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(function(r){
var cp=r.clone();
caches.open(C).then(function(c){c.put(e.request,cp)});
return r}).catch(function(){return caches.match(e.request)}))});
