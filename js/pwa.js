/* js/pwa.js — 注册 Service Worker（仅在 https 或 localhost 下生效，其它环境自动跳过） */
'use strict';
(function () {
  if (!('serviceWorker' in navigator)) return;
  const h = location.hostname;
  const secure = location.protocol === 'https:' || h === 'localhost' || h === '127.0.0.1';
  if (!secure) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(err => console.warn('[PWA] Service Worker 注册失败', err));
  });
})();
