const CACHE='meu-querido-cafe-v6-artes1';
const ARQUIVOS=[
  "index.html",
  "manifest.json",
  "artes/personagens/modelos.js",
  "artes/personagens/gato.js",
  "artes/personagens/animais.js",
  "artes/moveis/mesas.js",
  "artes/moveis/cadeiras.js",
  "artes/moveis/objetos.js",
  "artes/cozinha/equipamentos.js",
  "artes/receitas/pratos.js",
  "artes/ambientes/interior.js",
  "artes/ambientes/exterior.js",
  "artes/ambientes/iluminacao.js",
  "artes/personagens/limusine.js",
  "artes/personagens/figurinos.js",
  "js/jogo.js",
  "artes/mesas/mesa.png",
  "artes/mesas/mesa10.png",
  "artes/mesas/mesa2.png",
  "artes/mesas/mesa3.png",
  "artes/mesas/mesa4.png",
  "artes/mesas/mesa5.png",
  "artes/mesas/mesa6.png",
  "artes/mesas/mesa7.png",
  "artes/mesas/mesa8.png",
  "artes/mesas/mesa9.png",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png"
];
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(ARQUIVOS.map(f=>new Request(f,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('meu-querido-cafe-')&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  try{return await fetch(r,{cache:'no-cache'})}
  catch(err){
   const c=await caches.open(CACHE);
   const fallback=await c.match(r,{ignoreSearch:true});
   if(fallback)return fallback;
   if(r.mode==='navigate'||new URL(r.url).pathname===new URL(self.registration.scope).pathname)
    return (await c.match('index.html'))||Response.error();
   return Response.error();
  }
 })());
});
