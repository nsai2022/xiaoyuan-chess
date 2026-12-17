/* sw.js — Service Worker：离线缓存 + 自动更新
 *
 * 策略：安装时预缓存核心文件；之后对同源 GET 请求采用
 *       「网络优先（4 秒超时）→ 失败则回退缓存」。
 * 效果：联网时每次打开都是最新代码（平时改完代码直接部署即可），
 *       断网/弱网时自动用缓存，游戏照常能玩，已缓存音乐可离线播放。
 * 背景音乐独立按需缓存，不随代码版本重新下载。
 *
 * 什么时候需要改本文件：
 *   1. 新增 / 删除 / 改名了文件  → 同步修改下面的 ASSETS 列表
 *   2. 想更新核心缓存版本            → 把 CACHE_VERSION 加 1
 * （只是修改 js/css 内容，不需要动本文件）
 */
const CACHE_VERSION = 'ink-1.9.0-abyss';
const CACHE_PREFIX = 'xiaoyuan-chess-';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const NET_TIMEOUT = 4000;
// 独立于代码版本，按使用时间淘汰。只有完整音频进入缓存。
const MUSIC_CACHE=CACHE_PREFIX+'music-v1';
const MUSIC_LIMIT=100*1000*1000;
const META=new URL('__music_cache_meta__',self.registration.scope).href;
const isMusic=url=>url.origin===self.location.origin &&
  url.pathname.startsWith(new URL('audio/',self.registration.scope).pathname) &&
  /\.(mp3|m4a|opus|ogg|flac)$/i.test(url.pathname);
let writes=Promise.resolve(), downloads=Promise.resolve(), generation=0;
const pending=new Map();
let activeDownload;
function mutate(fn){
  const task=writes.then(fn);writes=task.catch(()=>{});return task;
}
async function metadata(cache){
  try{return await (await cache.match(META)).json();}catch{return {};}
}
function saveMeta(cache,m){return cache.put(META,new Response(JSON.stringify(m)));}
async function trimMusic(cache,m,keep){
  let total=Object.values(m).reduce((a,e)=>a+e.size,0);
  for(const key of Object.keys(m).sort((a,b)=>m[a].used-m[b].used)){
    if(total<=MUSIC_LIMIT)break;
    if(key===keep)continue;
    await cache.delete(key);total-=m[key].size;delete m[key];
  }
  return total;
}
async function storeMusic(url,response,gen){
  if(response.status!==200||response.redirected||response.headers.has('content-range'))return false;
  const declared=Number(response.headers.get('content-length'));
  if(declared>MUSIC_LIMIT)return false;
  const blob=await response.blob();
  if(!blob.size||blob.size>MUSIC_LIMIT)return false;
  return mutate(async()=>{
    if(gen!==generation)return false;
    const cache=await caches.open(MUSIC_CACHE),m=await metadata(cache);
    const headers=new Headers(response.headers);
    headers.delete('content-encoding');headers.set('content-length',blob.size);
    m[url]={size:blob.size,used:Date.now()};
    await trimMusic(cache,m,url);
    try{
      await cache.put(url,new Response(blob,{headers}));
      await saveMeta(cache,m);
      return true;
    }catch{
      await cache.delete(url);delete m[url];await saveMeta(cache,m).catch(()=>{});
      return false;
    }
  });
}
function touchMusic(url){
  return mutate(async()=>{
    const cache=await caches.open(MUSIC_CACHE),m=await metadata(cache);
    if(m[url]){m[url].used=Date.now();await saveMeta(cache,m);}
  });
}
function cacheMusicResponse(url,response){
  if(pending.has(url))return pending.get(url);
  const gen=generation;
  const task=storeMusic(url,response.clone(),gen).catch(()=>false);
  pending.set(url,task);
  task.finally(()=>{if(pending.get(url)===task)pending.delete(url);}).catch(()=>{});
  return task;
}
function cacheMusic(url){
  if(pending.has(url))return pending.get(url);
  const gen=generation;
  const task=downloads.then(async()=>{
    if(gen!==generation)return false;
    const cache=await caches.open(MUSIC_CACHE);
    if(await cache.match(url)){await touchMusic(url);return true;}
    const controller=new AbortController();activeDownload=controller;
    const timeout=setTimeout(()=>controller.abort(),300000);
    try{
      const res=await fetch(url,{signal:controller.signal,cache:'no-cache'});
      return await storeMusic(url,res,gen);
    }catch{return false;}finally{clearTimeout(timeout);if(activeDownload===controller)activeDownload=null;}
  });
  downloads=task.catch(()=>{});
  pending.set(url,task);
  task.finally(()=>{if(pending.get(url)===task)pending.delete(url);}).catch(()=>{});
  return task;
}
async function musicStats(){
  const cache=await caches.open(MUSIC_CACHE),m=await metadata(cache);
  const entries=Object.values(m);
  return {count:entries.length,bytes:entries.reduce((a,e)=>a+e.size,0),limit:MUSIC_LIMIT};
}
self.addEventListener('message',event=>{
  const {type,url}=event.data||{},port=event.ports[0];
  if(!['music-cache','music-stats','music-clear'].includes(type))return;
  event.waitUntil((async()=>{
    try{
      let ok=true;
      if(type==='music-cache'){
        const track=new URL(url,self.registration.scope);
        ok=isMusic(track)&&await cacheMusic(track.href);
      }else if(type==='music-clear'){
        generation++;activeDownload?.abort();pending.clear();
        await mutate(()=>caches.delete(MUSIC_CACHE));
      }
      port?.postMessage({ok,...await musicStats()});
    }catch{port?.postMessage({ok:false});}
  })());
});

const ASSETS = [
  './', 'index.html', 'icons/iron-armor.webp',
  'audio/sans/mus_rotate.wav',
  'audio/sans/mus_sfx_a_gigatalk.wav',
  'audio/sans/mus_sfx_eyeflash.wav',
  'audio/sans/mus_sfx_rainbowbeam_1.wav',
  'audio/sans/mus_sfx_segapower.wav',
  'audio/sans/mus_sfx_swipe.wav',
  'audio/sans/snd_damage.wav',
  'audio/sans/snd_grab.wav',
  'audio/sans/snd_impact.wav',
  'audio/sans/snd_instanoise.wav',
  'audio/sans/snd_spearappear.wav',
  'audio/sans/snd_spearrise.wav',
  'audio/sans/snd_txtsans.wav',
  'audio/sans/snd_txtsans2.wav',
  'audio/sans/snd_vaporized.wav',
  'manifest.webmanifest',
  'css/style.css',
  'js/config.js',
  'js/state.js',
  'js/core.js',
  'js/audio.js',
  'js/entities.js',
  'js/turn.js',
  'js/combat.js',
  'js/ai.js',
  'js/ui.js',
  'js/draw.js',
  'js/daylight.js',
  'js/render.js',
  'js/relic.js',
  'js/developer.js','js/abyss.js','icons/devourer2.webp','icons/devourer.webp',
  'js/main.js',
  'js/pwa.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(ASSETS.map(async url => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res.ok && !res.redirected) await cache.put(url, res);
        else console.warn('[SW] 预缓存跳过（响应异常）：', url, res.status);
      } catch (err) {
        console.warn('[SW] 预缓存失败：', url, err);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // 迁移上一版本已下载的音乐，避免重复消耗流量。
    const old=keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE_NAME&&k!==MUSIC_CACHE);
    for(const key of old.reverse()){
      const cache=await caches.open(key);
      for(const req of await cache.keys()){
        if(!isMusic(new URL(req.url)))continue;
        if(await (await caches.open(MUSIC_CACHE)).match(req.url))continue;
        const res=await cache.match(req);
        try{await storeMusic(req.url,res,generation);}catch{}
      }
      await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url=new URL(req.url);
  if (url.origin !== self.location.origin) return; // 不拦截跨域请求
  if(isMusic(url)){
    const result=serveMusic(req);
    event.respondWith(result.then(r=>r.response));
    event.waitUntil(result.then(r=>r.background).catch(()=>{}));
    return;
  }
  event.respondWith(networkFirst(req));
});

function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(req, { cache: 'no-cache' }).then(
      res => { clearTimeout(timer); resolve(res); },
      err => { clearTimeout(timer); reject(err); }
    );
  });
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const res = await fetchWithTimeout(req, NET_TIMEOUT);
    if (res.ok && res.status === 200 && !res.redirected && res.type === 'basic') {
      cache.put(req, res.clone()).catch(() => {});
    }
    return res;
  } catch (err) {
    const hit =
      (await cache.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? await cache.match('./') : undefined);
    if (hit) return hit;
    throw err;
  }
}

async function serveMusic(req){
  const hit=await caches.open(MUSIC_CACHE).then(cache=>cache.match(req.url)).catch(()=>null);
  if(!hit){
    // 播放不必等待整首下载完成。
    const response=await fetch(req);
    return {response,background:response.status===200?cacheMusicResponse(req.url,response):response.ok?cacheMusic(req.url):undefined};
  }
  const background=touchMusic(req.url).catch(()=>{});
  const header=req.headers.get('range');
  if(!header)return {response:hit,background};
  const range=/^bytes=(\d*)-(\d*)$/i.exec(header);
  if(!range||(!range[1]&&!range[2]))return {response:await fetch(req),background};
  const blob=await hit.blob();
  const start=range[1]?Number(range[1]):Math.max(0,blob.size-Number(range[2]));
  const end=Math.min(range[1]&&range[2]?Number(range[2]):blob.size-1,blob.size-1);
  if(start>end)return {response:new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}}),background};
  return {response:new Response(blob.slice(start,end+1),{status:206,headers:{
    'Content-Type':hit.headers.get('content-type')||'application/octet-stream',
    'Content-Length':String(end-start+1),
    'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Accept-Ranges':'bytes'}}),background};
}
