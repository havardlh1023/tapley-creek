const BOARD = 'https://script.google.com/macros/s/AKfycbwAyzpsP_Qpc221bOoRjomVJVtG-la1Bs3_ZVxo-LeFqIMX2N0RdBKkYuipPwhtLv_8NA/exec';
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('push', e => e.waitUntil((async () => {
  let body = 'Someone just checked in. Tap to see the map.', tag = 'checkin';
  try {
    const v = await (await fetch(BOARD + '?q=last&t=' + Date.now(), { credentials: 'omit', signal: AbortSignal.timeout(12000) })).json();
    if (v.name && Date.now() - v.at < 72e5) { body = `${v.name}${v.guests ? ` + ${v.guests} guest${v.guests > 1 ? 's' : ''}` : ''} checked in at ${v.spot}`; tag = v.id; }
  } catch {}
  await registration.showNotification('Tapley Creek', { body, tag, icon: 'icon-192.png' });
})()));
addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(w => w.length ? w[0].focus() : clients.openWindow('./')));
});
