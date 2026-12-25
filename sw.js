console.log('Service Worker ทำงานแล้ว');

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
});