const V="wa-crm-v26",SH="wa-crm-share",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","libphonenumber-mobile.js","xlsx.mini.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x.indexOf("wa-crm-v")==0).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function takeShare(req){try{const fd=await req.formData(),c=await caches.open(SH);for(const k of await c.keys())await c.delete(k);
 const files=fd.getAll("files").filter(f=>f&&f.name!==undefined&&f.size>=0),meta={title:fd.get("title")||"",text:fd.get("text")||"",url:fd.get("url")||"",files:files.map(f=>({name:f.name,type:f.type}))};
 await c.put("meta",new Response(JSON.stringify(meta),{headers:{"content-type":"application/json"}}));
 for(let i=0;i<files.length;i++)await c.put("f"+i,new Response(files[i],{headers:{"content-type":files[i].type||"application/octet-stream"}}))}catch(e){}
 return Response.redirect(new URL("index.html?share=1",self.registration.scope).href,303)}
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!=location.origin)return;
 if(e.request.method=="POST"&&/\/share-target$/.test(u.pathname)){e.respondWith(takeShare(e.request));return}
 if(e.request.method!="GET")return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>{const n=fetch(e.request).then(r=>{if(r.ok)caches.open(V).then(c=>c.put(e.request,r.clone()));return r}).catch(()=>h);return h||n}))});
