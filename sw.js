/* sw.js — Service Worker：离线缓存 + 自动更新
 *
 * 策略：安装时预缓存核心文件；之后对同源 GET 请求采用
 *       「网络优先（4 秒超时）→ 失败则回退缓存」。
 * 效果：联网时每次打开都是最新代码（平时改完代码直接部署即可），
 *       断网/弱网时自动用缓存，游戏照常能玩。
 *
 * 什么时候需要改本文件：
 *   1. 新增 / 删除 / 改名了文件  → 同步修改下面的 ASSETS 列表
 *   2. 想强制清空所有旧缓存      → 把 CACHE_VERSION 加 1
 * （只是修改 js/css 内容，不需要动本文件）
 */
const CACHE_VERSION = 'ink-1.7.3-preview';
const CACHE_PREFIX = 'xiaoyuan-chess-';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const NET_TIMEOUT = 4000;

const ASSETS = [
  './', 'index.html', 'icons/iron-armor.webp', 'audio/Build.mp3', 'audio/Explore.mp3', 'audio/Sans.m4a', 'audio/Crown.mp3',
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
    await Promise.all(
      keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map(k => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url=new URL(req.url);
  if (url.origin !== self.location.origin) return; // 不拦截跨域请求
  if(req.headers.has('range')&&['.mp3','.m4a'].some(ext=>url.pathname.endsWith(ext))){
    event.respondWith(serveMusic(req));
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
  const range=/^bytes=(\d+)-(\d*)$/i.exec(req.headers.get('range'));
  const hit=await (await caches.open(CACHE_NAME)).match(req.url);
  if(!hit||!range)return fetch(req);
  const blob=await hit.blob();
  const start=Number(range[1]),end=Math.min(range[2]?Number(range[2]):blob.size-1,blob.size-1);
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}});
  return new Response(blob.slice(start,end+1),{status:206,headers:{
    'Content-Type':req.url.split('?')[0].endsWith('.m4a')?'audio/mp4':'audio/mpeg','Content-Length':String(end-start+1),
    'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Accept-Ranges':'bytes'}});
}
