import httpClient from '../../services/httpClient';

export const SEND_NOTIFICATION_REQUEST = 'SEND_NOTIFICATION_REQUEST';
export const SEND_NOTIFICATION_SUCCESS = 'SEND_NOTIFICATION_SUCCESS';
export const SEND_NOTIFICATION_FAILURE = 'SEND_NOTIFICATION_FAILURE';

export const SEND_MULTICAST_NOTIFICATION_REQUEST = 'SEND_MULTICAST_NOTIFICATION_REQUEST';
export const SEND_MULTICAST_NOTIFICATION_SUCCESS = 'SEND_MULTICAST_NOTIFICATION_SUCCESS';
export const SEND_MULTICAST_NOTIFICATION_FAILURE = 'SEND_MULTICAST_NOTIFICATION_FAILURE';

export const SEND_TOPIC_NOTIFICATION_REQUEST = 'SEND_TOPIC_NOTIFICATION_REQUEST';
export const SEND_TOPIC_NOTIFICATION_SUCCESS = 'SEND_TOPIC_NOTIFICATION_SUCCESS';
export const SEND_TOPIC_NOTIFICATION_FAILURE = 'SEND_TOPIC_NOTIFICATION_FAILURE';

export const ADD_NOTIFICATION = 'ADD_NOTIFICATION';
export const MARK_NOTIFICATION_READ = 'MARK_NOTIFICATION_READ';
export const MARK_ALL_NOTIFICATIONS_READ = 'MARK_ALL_NOTIFICATIONS_READ';
export const CLEAR_NOTIFICATIONS = 'CLEAR_NOTIFICATIONS';
export const CLEAR_NOTIFICATION = 'CLEAR_NOTIFICATION';
export const LOAD_NOTIFICATIONS_FROM_STORAGE = 'LOAD_NOTIFICATIONS_FROM_STORAGE';

// Async thunk for sending single device notification
export const sendNotification = (token, title, body, data, userId = {}) => {
  return async (dispatch) => {
    dispatch({
      type: SEND_NOTIFICATION_REQUEST,
    });

    try {
      const response = await httpClient.post('/notifications/send', {
        type: 'single',
        token,
        title,
        body,
        data,
      });

      dispatch({
        type: SEND_NOTIFICATION_SUCCESS,
        payload: response.data,
      });

      return response.data;
    } catch (error) {
      dispatch({
        type: SEND_NOTIFICATION_FAILURE,
        payload: error.message || 'Failed to send notification',
      });
      throw error;
    }
  };
};

// Async thunk for sending multicast notification
export const sendMulticastNotification = (tokens, title, body, data = {}) => {
  return async (dispatch) => {
    dispatch({
      type: SEND_MULTICAST_NOTIFICATION_REQUEST,
    });

    try {
      const response = await httpClient.post('/notifications/send', {
        type: 'multicast',
        tokens,
        title,
        body,
        data,
      });

      dispatch({
        type: SEND_MULTICAST_NOTIFICATION_SUCCESS,
        payload: response.data,
      });

      return response.data;
    } catch (error) {
      dispatch({
        type: SEND_MULTICAST_NOTIFICATION_FAILURE,
        payload: error.message || 'Failed to send multicast notification',
      });
      throw error;
    }
  };
};

// Async thunk for sending topic notification
export const sendTopicNotification = (topic, title, body, data = {}) => {
  return async (dispatch) => {
    dispatch({
      type: SEND_TOPIC_NOTIFICATION_REQUEST,
    });

    try {
      const response = await httpClient.post('/notifications/send', {
        type: 'topic',
        topic,
        title,
        body,
        data,
      });

      dispatch({
        type: SEND_TOPIC_NOTIFICATION_SUCCESS,
        payload: response.data,
      });

      return response.data;
    } catch (error) {
      dispatch({
        type: SEND_TOPIC_NOTIFICATION_FAILURE,
        payload: error.message || 'Failed to send topic notification',
      });
      throw error;
    }
  };
};

// Action creators for managing notifications in state
export const addNotification = (notification) => ({
  type: ADD_NOTIFICATION,
  payload: notification
});

export const markNotificationRead = (id) => ({
  type: MARK_NOTIFICATION_READ,
  payload: id
});

export const markAllNotificationsRead = () => ({
  type: MARK_ALL_NOTIFICATIONS_READ
});

export const clearNotifications = () => ({
  type: CLEAR_NOTIFICATIONS
});

export const clearNotification = (id) => ({
  type: CLEAR_NOTIFICATION,
  payload: id
});

export const loadNotificationsFromStorage = () => ({
  type: LOAD_NOTIFICATIONS_FROM_STORAGE
});
