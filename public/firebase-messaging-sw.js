/* eslint-env serviceworker */
/* global importScripts, firebase */

// Firebase Messaging Service Worker
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

// Firebase configuration (must match your app's config)
const firebaseConfig = {
    apiKey: "AIzaSyCoAJIUv_ZT0Y5Rg-6sQyIGAHsHDq6K4uY",
    authDomain: "ndeks-fcm.firebaseapp.com",
    projectId: "ndeks-fcm",
    storageBucket: "ndeks-fcm.firebasestorage.app",
    messagingSenderId: "1071941827248",
    appId: "1:1071941827248:web:ed346c965e5e21aae45975",
    measurementId: "G-MYHJBBWDG9"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Messaging
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icon.png', // Add your icon path
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
