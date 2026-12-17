const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root='https://example.org/game/';
const stores=new Map(),events={},key=k=>typeof k==='string'?k:k.url;
const caches={
 async open(name){
   if(!stores.has(name))stores.set(name,new Map());
   const m=stores.get(name);
   return {match:async k=>m.get(key(k))?.clone(),put:async(k,r)=>m.set(key(k),r.clone()),delete:async k=>m.delete(key(k)),keys:async()=>[...m.keys()].map(k=>new Request(k))};
 },
 keys:async()=>[...stores.keys()],delete:async name=>stores.delete(name)
};
let net=0,offline=false;
const box={URL,Headers,Response,Request,AbortController,setTimeout,clearTimeout,caches,console,
 fetch:async req=>{net++;if(offline)throw Error('offline');return new Response('0123456789',{headers:{'Content-Type':'audio/mp4','Content-Length':'10'}})},
 self:{registration:{scope:root},location:{origin:'https://example.org'},addEventListener:(n,f)=>events[n]=f,clients:{claim:async()=>{}},skipWaiting:async()=>{}}};
const code=fs.readFileSync(__dirname+'/../sw.js','utf8');
vm.createContext(box);vm.runInContext(code,box);
const run=(s)=>vm.runInContext(s,box);
function msg(type,url){
 return new Promise(resolve=>events.message({data:{type,url},ports:[{postMessage:resolve}],waitUntil:p=>p.catch(e=>{throw e})}));
}
(async()=>{
 assert(!run('ASSETS.some(p=>isMusic(new URL(p,self.registration.scope)))'));
 // Full response is retained without a second download.
 const u=root+'audio/a.m4a';
 let result=await box.serveMusic(new Request(u));assert.equal(await result.response.text(),'0123456789');assert.equal(await result.background,true);assert.equal(net,1);
 offline=true;
 result=await box.serveMusic(new Request(u,{headers:{Range:'bytes=2-5'}}));
 assert.equal(result.response.status,206);assert.equal(await result.response.text(),'2345');await result.background;
 result=await box.serveMusic(new Request(u,{headers:{Range:'bytes=-3'}}));
 assert.equal(await result.response.text(),'789');await result.background;
 assert.equal((await msg('music-stats')).bytes,10);
 assert.equal((await msg('music-cache',u)).ok,true);
 assert.equal(net,1);
 // simulate a small cache cap to exercise LRU
 const small=vm.createContext({...box,self:{...box.self,addEventListener:()=>{}}});vm.runInContext(code.replace('100*1000*1000','21'),small);
 offline=false;
 await small.cacheMusic(root+'audio/b.mp3');
 await small.cacheMusic(root+'audio/c.mp3');
 const cache=await caches.open('xiaoyuan-chess-music-v1');
 assert(!await cache.match(u));assert(await cache.match(root+'audio/c.mp3'));
 assert.equal((await msg('music-clear')).bytes,0);
 console.log('Music cache: no install preload, reuse, HTTP ranges, offline, LRU, clear passed');
})().catch(e=>{console.error(e);process.exitCode=1});
