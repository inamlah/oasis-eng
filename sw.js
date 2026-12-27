// Shows notifications only. It stores no pages, so updates always arrive.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(m.title || 'صفحة المهندسين', {
    body: m.body || '', tag: m.tag, icon: 'icon-192.png', dir: 'rtl', lang: 'ar',
    data: /^[a-z]*$/.test(m.page || '') ? m.page || '' : '',
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL('./' + (e.notification.data ? '#' + e.notification.data : ''), self.registration.scope).href;
  e.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: 'window' }))[0];
    if (!open) return self.clients.openWindow(url);
    await open.focus();
    if (e.notification.data) return open.navigate(url).catch(() => {});
  })());
});
