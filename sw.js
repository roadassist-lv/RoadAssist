self.addEventListener('install', event => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target=new URL(event.notification.data?.url||'/',self.location.origin);
  const url=target.origin===self.location.origin?target.href:'/'; 
  event.waitUntil(clients.matchAll({type:'window', includeUncontrolled:true}).then(list => {
    for (const client of list) {
      if ('focus' in client) { return client.focus(); }
    }
    if (clients.openWindow) return clients.openWindow(url);
  }));
});

self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch(e) { data = {body: event.data ? event.data.text() : ''}; }
  event.waitUntil(self.registration.showNotification(data.title || 'Towing Sistēma', {
    body: data.body || 'Jauns pasūtījums',
    tag: data.tag || 'towing-order',
    data: {url: data.url || '/'}
  }));
});
