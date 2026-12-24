// Unlocks the encrypted files with the key that the password page stored.
const SALT='fXOzQEcJEtz6Y8OCD4jKoQ==',S=new URL(registration.scope).pathname,T={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',webp:'image/webp',png:'image/png'};let K;
const get=()=>K?Promise.resolve(K):new Promise(y=>{const r=indexedDB.open('preview',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onerror=()=>y(null);r.onsuccess=()=>{const q=r.result.transaction('k').objectStore('k').get('key');q.onsuccess=()=>{r.result.close();const k=q.result;y(K=k&&k.salt===SALT?k:null)};q.onerror=()=>y(null)}});
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function open(u,nav){const k=await get(),to=u.pathname.slice(S.length);if(!k)return nav?Response.redirect(S+'?to='+encodeURIComponent(to+u.search)):new Response('',{status:403});
let p=decodeURIComponent(to.slice(5));if(!p||p.endsWith('/'))p+='index.html';const n=hex(await crypto.subtle.sign('HMAC',k.mac,new TextEncoder().encode(p))).slice(0,40),r=await fetch(S+'d/'+n+'.bin');if(!r.ok)return new Response('Not found',{status:404});
const d=new Uint8Array(await r.arrayBuffer());return new Response(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},k.aes,d.slice(12)),{headers:{'Content-Type':T[p.split('.').pop()]||'application/octet-stream','Cache-Control':'no-store','X-Robots-Tag':'noindex'}})}
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin===location.origin&&u.pathname.startsWith(S+'site/'))e.respondWith(open(u,e.request.mode==='navigate'))});
