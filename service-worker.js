
const CACHE_NAME = "quran-app-v1";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    self.clients.claim()
  );
});

// Push Notifications
self.addEventListener("push", event => {
  let data = {
    title: "قورئانی پیرۆز",
    body: "کاتی نوێژە، خوا پەروەردگارمان قبوڵی بکات",
    icon: "IMG_6866.png"
  };

  if (event.data) {
    try {
      data = { ...data, ...event.data.json() };
    } catch (error) {}
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: data.icon,
      badge: "IMG_6866.png",
      dir: "rtl",
      lang: "ku"
    })
  );
});

// Notification Click
self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    self.clients.openWindow("./")
  );
});
