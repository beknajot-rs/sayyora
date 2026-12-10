/* Bemunora ilovasi: sahifa qobig'ini saqlab, internet sekin yoki yo'q paytda ham tez ochadi.
   O'z fayllarimiz: avval internetdan (yangilanish darhol keladi), bo'lmasa saqlangan nusxa.
   three.js, Firebase kutubxonasi va shriftlar: versiyali, shuning uchun saqlangan nusxa ishlatiladi.
   Firebase ma'lumotlari (xabarlar, kirish) bu yerdan o'tmaydi. */
const V = 'bemunora-v1';
const SHELL = ['./', './index.html', './games.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-64.png'];
const LIBS = /^https:\/\/(cdn\.jsdelivr\.net\/npm\/three@|www\.gstatic\.com\/firebasejs\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/)/;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('bemunora-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === self.location.origin) e.respondWith(fresh(r));
  else if (LIBS.test(r.url)) e.respondWith(kept(r));
});
async function fresh(r) {
  const c = await caches.open(V), nav = r.mode === 'navigate';
  const key = nav ? './index.html' : r;
  try {
    const res = await fetch(nav ? new Request(r.url, { cache: 'no-cache', credentials: 'same-origin' }) : r, nav ? undefined : { cache: 'no-cache' });
    if (res.ok) c.put(key, res.clone());
    return res;
  } catch (err) {
    const hit = await c.match(key, { ignoreSearch: true });
    if (hit) return hit;
    throw err;
  }
}
async function kept(r) {
  const c = await caches.open(V), hit = await c.match(r);
  if (hit) return hit;
  const res = await fetch(r);
  if (res.ok || res.type === 'opaque') c.put(r, res.clone());
  return res;
}
// Bildirishnoma bosilsa: ilovani ochib, yozishmaga o'tamiz
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const open = (e.notification.data && e.notification.data.open) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    for (const w of ws) { if ('focus' in w) { w.postMessage({ open }); return w.focus(); } }
    return self.clients.openWindow('./' + (open ? '#' + open : ''));
  }));
});
