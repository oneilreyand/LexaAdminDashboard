import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

// 🔹 Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// 🔹 VAPID key — pastikan ini dari Firebase Console (Cloud Messaging tab)
let vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY;

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// 🔹 Request permission and get FCM token
export const requestPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      // console.log("🔑 Using sanitized VAPID key:", vapidKey);
      const token = await getToken(messaging, { vapidKey });
      // console.log("✅ FCM Token:", token);
      return token;
    } else {
      // console.warn("❌ Notification permission denied");
      return null;
    }
  } catch (error) {
    console.error("🔥 Error getting FCM token:", error.message);
    if (error.code === "messaging/permission-blocked") {
      console.error("❌ FCM permission blocked. Check browser settings.");
    } else if (error.code === "messaging/unsupported-browser") {
      console.error("❌ FCM not supported in this browser.");
    } else if (error.code === "messaging/invalid-vapid-key") {
      console.error(
        "❌ Invalid VAPID key. Regenerate from Firebase Console → Project Settings → Cloud Messaging → Web Push Certificates → Key pair."
      );
    } else if (error.code === "messaging/failed-service-worker-registration") {
      console.error("❌ Failed to register service worker. Check service worker file.");
    } else if (error.message.includes("403") || error.message.includes("PERMISSION_DENIED")) {
      console.error(
        "❌ Firebase permission denied (403). Possible causes:\n" +
        "  - Invalid or expired VAPID key. Regenerate from Firebase Console.\n" +
        "  - API key restrictions. Check Firebase Console → Project Settings → General → Your apps → API key restrictions.\n" +
        "  - Project ID mismatch or incorrect Firebase config.\n" +
        "  - Service account permissions if using server-side."
      );
    } else if (error.message.includes("atob")) {
      console.error(
        "⚠️ VAPID key decoding failed. Ensure it's a valid base64 string from Firebase Console."
      );
    } else {
      console.error("❌ Unknown FCM error:", error);
    }
    return null;
  }
};

// 🔹 Send token to backend
export const sendFCMTokenToBackend = async (token) => {
  try {
    const userToken = localStorage.getItem("authToken");
    if (!userToken) {
      console.warn("⚠️ No auth token found in localStorage");
      return;
    }

    // Check if this token has already been sent to avoid duplicates
    const lastSentToken = localStorage.getItem("lastSentFcmToken");
    if (lastSentToken === token) {
      console.log("ℹ️ FCM token already sent to backend, skipping duplicate send");
      return;
    }

    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users/fcm-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${userToken}`,
      },
      body: JSON.stringify({ fcmToken: token }),
    });

    if (response.ok) {
      console.log("✅ FCM token sent to backend successfully");
      // Store the token to prevent duplicate sends
      localStorage.setItem("lastSentFcmToken", token);
    } else {
      console.error("❌ Failed to send FCM token to backend");
    }
  } catch (error) {
    console.error("🔥 Error sending FCM token to backend:", error);
  }
};

// 🔹 Subscribe to topic
export const subscribeToTopic = async (topic) => {
  try {
    const userToken = localStorage.getItem("authToken");
    if (!userToken) {
      console.warn("⚠️ No auth token found");
      return;
    }

    // Get FCM registration token (if not already stored)
    const fcmToken = await getToken(messaging, { vapidKey });
    if (!fcmToken) {
      console.error("❌ Unable to get FCM token");
      return;
    }

    // Note: Firebase v9+ does not have subscribeToTopic in the messaging module.
    // Topic subscriptions are handled server-side via FCM Admin SDK.
    // For client-side, we can only manage tokens, not topics directly.
    // No server notification needed as the route is not implemented.
    console.log(`✅ Topic subscription prepared: ${topic} (server-side handling required)`);
  } catch (error) {
    console.error("🔥 Error preparing topic subscription:", error);
  }
};

// 🔹 Listen to foreground messages
export const setupMessageListener = (dispatch) => {
  onMessage(messaging, (payload) => {
    console.log("💬 Message received:", payload);

    // Show browser notification if permission granted
    if (Notification.permission === "granted" && payload?.notification) {
      new Notification(payload.notification.title, {
        body: payload.notification.body,
        icon: "/icon.png",
      });
    }

    // Dispatch to Redux store to add to notification list
    if (dispatch && payload?.notification) {
      dispatch({
        type: "ADD_NOTIFICATION",
        payload: {
          title: payload.notification.title,
          body: payload.notification.body,
          type: "success",
        },
      });
    }
  });
};

export { messaging };
