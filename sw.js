// 更新前端后，把版本号 +1，员工手机会自动拿到新版
const V = 'wdy-v19';
const SHELL = ['./', 'index.html', 'config.js', 'lib/qrcode.js', 'lib/jsQR.js', 'manifest.webmanifest',
  'icons/logo.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});

// 网络优先，离线时用缓存（只处理本站 GET，不碰 API）
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const cp = r.clone();
      caches.open(V).then(c => c.put(e.request, cp));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});

// 手机推送：显示通知，按一下打开 App 对应的页面
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: e.data ? e.data.text() : '' }; }
  const m = d.data || d.notification || d;
  e.waitUntil(self.registration.showNotification(m.title || '修真悟道院', {
    body: m.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { link: m.link || '' }, tag: m.tag || undefined,
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL('./' + (e.notification.data && e.notification.data.link ? e.notification.data.link : ''), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    const w = ws.find(x => x.url.indexOf(self.registration.scope) === 0);
    if (w) { w.navigate(url).catch(() => {}); return w.focus(); }
    return self.clients.openWindow(url);
  }));
});
