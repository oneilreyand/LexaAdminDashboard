const NOTIFICATIONS_STORAGE_KEY = 'lexa_notifications';

const loadNotificationsFromStorage = () => {
  try {
    const stored = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : { notifications: [], unreadCount: 0 };
  } catch (error) {
    console.error('Error loading notifications from storage:', error);
    return { notifications: [], unreadCount: 0 };
  }
};

const saveNotificationsToStorage = (notifications, unreadCount) => {
  try {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify({
      notifications,
      unreadCount
    }));
  } catch (error) {
    console.error('Error saving notifications to storage:', error);
  }
};

const initialState = {
  notifications: [], // Array of notification objects
  unreadCount: 0,
  loading: false,
  error: null,
  lastSendResult: null, // Store result of last send operation
};

function notificationReducer(state = initialState, action) {
  switch (action.type) {
    case 'SEND_NOTIFICATION_REQUEST':
    case 'SEND_MULTICAST_NOTIFICATION_REQUEST':
    case 'SEND_TOPIC_NOTIFICATION_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      };

    case 'SEND_NOTIFICATION_SUCCESS':
    case 'SEND_MULTICAST_NOTIFICATION_SUCCESS':
    case 'SEND_TOPIC_NOTIFICATION_SUCCESS':
      return {
        ...state,
        loading: false,
        lastSendResult: action.payload,
        error: null,
      };

    case 'SEND_NOTIFICATION_FAILURE':
    case 'SEND_MULTICAST_NOTIFICATION_FAILURE':
    case 'SEND_TOPIC_NOTIFICATION_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
        lastSendResult: null,
      };

    case 'SEND_TOPIC_NOTIFICATION':
      // This action is dispatched from authActions to trigger topic notification
      // The actual sending is handled by the backend
      return state;

    case 'ADD_NOTIFICATION': {
      const newNotification = {
        id: Date.now() + Math.random(),
        ...action.payload,
        read: false,
        timestamp: new Date().toISOString(),
      };
      const newNotifications = [newNotification, ...state.notifications];
      const newUnreadCount = state.unreadCount + 1;
      saveNotificationsToStorage(newNotifications, newUnreadCount);
      return {
        ...state,
        notifications: newNotifications,
        unreadCount: newUnreadCount,
      };
    }

    case 'MARK_NOTIFICATION_READ': {
      const updatedNotifications = state.notifications.map(notification =>
        notification.id === action.payload
          ? { ...notification, read: true }
          : notification
      );
      const newUnreadCount = updatedNotifications.filter(n => !n.read).length;
      saveNotificationsToStorage(updatedNotifications, newUnreadCount);
      return {
        ...state,
        notifications: updatedNotifications,
        unreadCount: newUnreadCount,
      };
    }

    case 'MARK_ALL_NOTIFICATIONS_READ': {
      const updatedNotifications = state.notifications.map(notification => ({
        ...notification,
        read: true,
      }));
      saveNotificationsToStorage(updatedNotifications, 0);
      return {
        ...state,
        notifications: updatedNotifications,
        unreadCount: 0,
      };
    }

    case 'CLEAR_NOTIFICATIONS':
      saveNotificationsToStorage([], 0);
      return {
        ...state,
        notifications: [],
        unreadCount: 0,
      };

    case 'CLEAR_NOTIFICATION': {
      const updatedNotifications = state.notifications.filter(notification => notification.id !== action.payload);
      const newUnreadCount = updatedNotifications.filter(n => !n.read).length;
      saveNotificationsToStorage(updatedNotifications, newUnreadCount);
      return {
        ...state,
        notifications: updatedNotifications,
        unreadCount: newUnreadCount,
      };
    }

    case 'LOAD_NOTIFICATIONS_FROM_STORAGE': {
      const storedData = loadNotificationsFromStorage();
      return {
        ...state,
        notifications: storedData.notifications,
        unreadCount: storedData.unreadCount,
      };
    }

    default:
      return state;
  }
}

export default notificationReducer;
