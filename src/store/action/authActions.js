import { authService } from '../../services';
import { addNotification } from './notificationActions';
import { getDeviceInfo } from '../../utils/utils';
import { enqueueSnackbar } from './snackbar';
import { requestPermission, sendFCMTokenToBackend, subscribeToTopic, setupMessageListener } from '../../services/firebaseService';




export const login = (email, password) => {
  return async (dispatch) => {
    dispatch({ type: 'LOGIN_REQUEST' });

    // Check if already authenticated for double login notification
    const wasAuthenticated = authService.isAuthenticated();

    try {
      const data = await authService.login(email, password);

      // Save token and user using service methods
      authService.setToken(data.token);
      authService.setUser(data.user);

      // Initialize FCM for authenticated users
      const fcmToken = await requestPermission();
      if (fcmToken) {
        await sendFCMTokenToBackend(fcmToken);
        await subscribeToTopic('profile-updates');
      }
      setupMessageListener(dispatch);

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          user: data.user,
          token: data.token,
        },
      });

      // Add notification for double login if already authenticated
      if (wasAuthenticated) {
        dispatch(addNotification({
          title: 'Double Login Detected',
          message: 'You have logged in from another session or device.',
          type: 'warning',
        }));
      }

      // Get device info for notification
      const deviceInfo = getDeviceInfo();

      // Add welcome notification with device info
      dispatch(addNotification({
        title: 'Welcome back!',
        message: `Hello ${data.user.name || data.user.email}! You have successfully logged in from ${deviceInfo.deviceType} using ${deviceInfo.browser}.`,
        type: 'success',
      }));



    } catch (error) {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: error.message,
      });
    }
  };
};

export const logout = () => {
  return async (dispatch) => {
    try {
      // Use service method to logout (now async)
      await authService.logout();

      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      console.error('Logout failed:', error);
      // Still dispatch logout to clear state even if backend fails
      dispatch({ type: 'LOGOUT' });
    }
  };
};

export const initAuth = () => {
  return async (dispatch) => {
    const token = authService.getToken();
    const user = authService.getUser();

    if (token && user) {
      dispatch({
        type: 'INIT_AUTH_SUCCESS',
        payload: {
          user: user,
          token: token,
        },
      });

      // Initialize FCM for authenticated users
      const fcmToken = await requestPermission();
      if (fcmToken) {
        await sendFCMTokenToBackend(fcmToken);
        await subscribeToTopic('profile-updates');
      }
      setupMessageListener(dispatch);
    } else {
      dispatch({
        type: 'INIT_AUTH_SUCCESS',
        payload: {
          user: null,
          token: null,
        },
      });
    }
  };
};

export const getAllUsers = () => {
  return async (dispatch) => {
    dispatch({
      type: 'GET_ALL_USERS_REQUEST'
    });

    try {
      const data = await authService.getAllUsers();

      // Dispatch success action with the data
      dispatch({
        type: 'GET_ALL_USERS_SUCCESS',
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: 'ERROR_GET_ALL_USERS',
        payload: error.message,
      });
    }
  };
};

export const getUserById = (id) => {
  return async (dispatch) => {
    dispatch({
      type: 'GET_USER_BY_ID_REQUEST'
    });

    try {
      const data = await authService.getUserById(id);

      // Dispatch success action with the data
      dispatch({
        type: 'GET_USER_BY_ID_SUCCESS',
        payload: data,
      });
    } catch (error) {
      console.error('Error fetching user by id:', error);
      dispatch({
        type: 'ERROR_GET_USER_BY_ID',
        payload: error.message,
      });
    }
  };
};

export const updateUserById = (userData) => {
  return async (dispatch) => {
    dispatch({
      type: 'UPDATE_USER_BY_ID_REQUEST'
    });

    try {
      const data = await authService.updateUserById(userData);

      // Dispatch success action with the data
      dispatch({
        type: 'UPDATE_USER_BY_ID_SUCCESS',
        payload: data,
      });
    } catch (error) {
      console.error('Error updating user by id:', error);
      dispatch({
        type: 'ERROR_UPDATE_USER_BY_ID',
        payload: error.message,
      });
    }
  };
};

export const updateProfileById = (id, userData) => {
  return async (dispatch) => {
    dispatch({
      type: 'UPDATE_PROFILE_BY_ID_REQUEST'
    });

    try {
      const data = await authService.updateProfileById(id, userData);

      // Dispatch success action with the data
      dispatch({
        type: 'UPDATE_PROFILE_BY_ID_SUCCESS',
        payload: data,
      });

      // Send notification to topic after successful update
      dispatch({
        type: 'SEND_TOPIC_NOTIFICATION',
        payload: {
          topic: 'profile-updates',
          title: 'Profile Updated',
          body: 'Your profile has been successfully updated!'
        }
      });

      // Show success snackbar
      dispatch(enqueueSnackbar('Profile updated successfully!', 'success'));

    } catch (error) {
      console.error('Error updating profile by id:', error);
      dispatch({
        type: 'ERROR_UPDATE_PROFILE_BY_ID',
        payload: error.message,
      });

      // Show error snackbar
      dispatch(enqueueSnackbar(error.message || 'Failed to update profile', 'error'));
    }
  };
};
