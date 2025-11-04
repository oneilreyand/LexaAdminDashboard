# Firebase Push Notifications Documentation

This document provides comprehensive documentation for Firebase Cloud Messaging (FCM) integration in the LexaAdminDashboard React application, with a focus on the NotificationPage.jsx component and related services.

## Table of Contents

1. [Overview](#overview)
2. [Firebase Configuration](#firebase-configuration)
3. [Service Worker Setup](#service-worker-setup)
4. [Core Services](#core-services)
5. [NotificationPage.jsx Implementation](#notificationpagejsx-implementation)
6. [Redux State Management](#redux-state-management)
7. [Usage Examples](#usage-examples)
8. [Troubleshooting](#troubleshooting)

## Overview

The application integrates Firebase Cloud Messaging (FCM) to enable push notifications across different platforms. The implementation supports:

- **Single Device Notifications**: Send notifications to individual FCM tokens
- **Multicast Notifications**: Send notifications to multiple devices simultaneously
- **Topic Notifications**: Send notifications to devices subscribed to specific topics
- **Foreground Message Handling**: Display notifications when the app is active
- **Background Message Handling**: Handle notifications when the app is not active

## Firebase Configuration

### Environment Variables

Add the following environment variables to your `.env` file:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_FIREBASE_VAPID_KEY=your_vapid_key
VITE_API_BASE_URL=your_backend_api_url
```

### Firebase Console Setup

1. **Create a Firebase Project**: Go to [Firebase Console](https://console.firebase.google.com/) and create a new project.

2. **Enable Cloud Messaging**:
   - Navigate to Project Settings → Cloud Messaging
   - Generate a new key pair for Web Push certificates
   - Copy the VAPID key to your environment variables

3. **Web App Configuration**:
   - Add a web app to your Firebase project
   - Copy the Firebase config object to your environment variables

## Service Worker Setup

The service worker (`public/firebase-messaging-sw.js`) handles background messages:

```javascript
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

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icon.png',
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
```

**Note**: The service worker uses hardcoded Firebase config for background message handling. Ensure this matches your environment variables.

## Core Services

### Firebase Service (`src/services/firebaseService.js`)

The main Firebase service provides the following functions:

#### `requestPermission()`
Requests notification permission and retrieves FCM token:

```javascript
import { requestPermission } from '../services/firebaseService';

const token = await requestPermission();
if (token) {
  console.log('FCM Token:', token);
}
```

#### `sendFCMTokenToBackend(token)`
Sends the FCM token to your backend for storage:

```javascript
await sendFCMTokenToBackend(token);
```

#### `subscribeToTopic(topic)`
Prepares topic subscription (handled server-side):

```javascript
await subscribeToTopic('news');
```

#### `setupMessageListener(dispatch)`
Sets up foreground message handling:

```javascript
import { setupMessageListener } from '../services/firebaseService';

setupMessageListener(dispatch);
```

## NotificationPage.jsx Implementation

The `NotificationPage.jsx` component provides a user interface for sending different types of notifications:

### Component Structure

```jsx
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import useNotificationHandlers from '../hooks/useNotificationHandlers';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import Card from '../components/atoms/Card';
import Label from '../components/atoms/Label';

const NotificationPage = () => {
  const { loading, lastSendResult } = useSelector(state => state.notifications);
  const { handleSendSingle, handleSendMulticast, handleSendTopic } = useNotificationHandlers();

  // State management for form inputs
  const [singleToken, setSingleToken] = useState('');
  const [singleTitle, setSingleTitle] = useState('');
  const [singleBody, setSingleBody] = useState('');

  // Similar state for multicast and topic notifications
  // ... form JSX
};
```

### Notification Types

#### Single Device Notification

```jsx
const onHandleSendSingle = () => {
  handleSendSingle(singleToken, singleTitle, singleBody, setSingleToken, setSingleTitle, setSingleBody);
};
```

#### Multicast Notification

```jsx
const onHandleSendMulticast = () => {
  handleSendMulticast(multicastTokens, multicastTitle, multicastBody, setMulticastTokens, setMulticastTitle, setMulticastBody);
};
```

#### Topic Notification

```jsx
const onHandleSendTopic = () => {
  handleSendTopic(topicName, topicTitle, topicBody, setTopicName, setTopicTitle, setTopicBody);
};
```

## Redux State Management

### Actions (`src/store/action/notificationActions.js`)

The notification actions handle different types of notification sending:

```javascript
// Single notification
export const sendNotification = (token, title, body, data, userId = {}) => ({
  type: SEND_NOTIFICATION_REQUEST,
  payload: { token, title, body, data }
});

// Multicast notification
export const sendMulticastNotification = (tokens, title, body, data = {}) => ({
  type: SEND_MULTICAST_NOTIFICATION_REQUEST,
  payload: { tokens, title, body, data }
});

// Topic notification
export const sendTopicNotification = (topic, title, body, data = {}) => ({
  type: SEND_TOPIC_NOTIFICATION_REQUEST,
  payload: { topic, title, body, data }
});
```

### Reducer (`src/store/reducer/notificationReducer.js`)

The notification reducer manages the notification state:

```javascript
const initialState = {
  notifications: [], // Array of notification objects
  unreadCount: 0,
  loading: false,
  error: null,
  lastSendResult: null, // Store result of last send operation
};
```

### Custom Hook (`src/hooks/useNotificationHandlers.js`)

The `useNotificationHandlers` hook provides convenient methods for handling notifications:

```javascript
const useNotificationHandlers = () => {
  const dispatch = useDispatch();
  const { showSuccess, showError } = useSnackbar();

  const handleSendSingle = async (singleToken, singleTitle, singleBody, setters) => {
    if (!singleToken || !singleTitle || !singleBody) {
      showError('Please fill in all fields for single device notification');
      return;
    }

    try {
      await dispatch(sendNotification(singleToken, singleTitle, singleBody));
      showSuccess('Notification sent successfully!');
      // Clear form
      setters.forEach(setter => setter(''));
    } catch {
      showError('Failed to send notification');
    }
  };

  // Similar implementations for multicast and topic handlers
};
```

## Usage Examples

### Basic Notification Sending

```jsx
import useNotificationHandlers from '../hooks/useNotificationHandlers';

const MyComponent = () => {
  const { handleSendSingle } = useNotificationHandlers();

  const sendNotification = () => {
    handleSendSingle(
      'fcm_token_here',
      'Hello!',
      'This is a test notification'
    );
  };

  return (
    <button onClick={sendNotification}>
      Send Notification
    </button>
  );
};
```

### Multicast Notification

```jsx
const sendToMultipleDevices = () => {
  const tokens = ['token1', 'token2', 'token3'];
  handleSendMulticast(
    tokens.join(','),
    'Bulk Update',
    'Your data has been updated'
  );
};
```

### Topic Notification

```jsx
const sendTopicNotification = () => {
  handleSendTopic(
    'announcements',
    'New Feature',
    'Check out our latest feature!'
  );
};
```

### Backend API Integration

The frontend dispatches actions that are handled by Redux middleware (likely redux-saga or redux-thunk) to make API calls to your backend. The backend should use Firebase Admin SDK to send notifications.

Example backend endpoint structure:

```javascript
// POST /api/notifications/send
{
  "type": "single", // "single", "multicast", or "topic"
  "token": "fcm_token", // for single
  "tokens": ["token1", "token2"], // for multicast
  "topic": "news", // for topic
  "title": "Notification Title",
  "body": "Notification Body",
  "data": {} // optional additional data
}
```

## Troubleshooting

### Common Issues

#### 1. Notification Permission Denied

**Error**: `Notification permission denied`

**Solution**:
- Ensure HTTPS is enabled (required for notifications)
- Check browser notification settings
- Request permission explicitly: `await Notification.requestPermission()`

#### 2. Invalid VAPID Key

**Error**: `Invalid VAPID key`

**Solution**:
- Regenerate VAPID key in Firebase Console
- Ensure the key is correctly set in environment variables
- Verify the key format (should be base64)

#### 3. Service Worker Registration Failed

**Error**: `Failed to register service worker`

**Solution**:
- Ensure `firebase-messaging-sw.js` is in the `public` folder
- Check service worker scope and registration
- Verify Firebase config in service worker matches app config

#### 4. FCM Token Not Generated

**Error**: `Unable to get FCM token`

**Solution**:
- Check Firebase project configuration
- Verify API key permissions
- Ensure VAPID key is correct
- Check browser compatibility

#### 5. Background Notifications Not Working

**Solution**:
- Verify service worker is registered correctly
- Check that Firebase config in SW matches app config
- Ensure SW file is accessible at root level
- Test with app closed/minimized

### Debug Tips

1. **Check Console Logs**: Enable verbose logging in Firebase
2. **Test Token Generation**: Use Firebase console to send test messages
3. **Verify Environment Variables**: Ensure all required env vars are set
4. **Browser DevTools**: Check Application tab for service worker status

### Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Limited support (iOS 16.4+)
- Mobile browsers: Generally good support

### Performance Considerations

- FCM tokens can expire; implement token refresh logic
- Limit multicast notifications to reasonable batch sizes
- Implement proper error handling and retry logic
- Monitor FCM quota usage in Firebase Console

## Additional Resources

- [Firebase Cloud Messaging Documentation](https://firebase.google.com/docs/cloud-messaging)
- [Firebase Web SDK Documentation](https://firebase.google.com/docs/reference/js)
- [Web Push Notifications Guide](https://developers.google.com/web/fundamentals/push-notifications)

---

This documentation covers the Firebase push notification implementation in the LexaAdminDashboard. For additional features or modifications, refer to the Firebase official documentation or create an issue in the project repository.
