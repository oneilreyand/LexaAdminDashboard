import { configureStore } from '@reduxjs/toolkit';
import testReducer from './reducer/test_reducer';
import themeReducer from './reducer/theme_reducer';
import snackbarReducer from './reducer/snackbar_reducer';
import offcanvasReducer from './reducer/offcanvas_reducer';
import calendarReducer from './reducer/calendar_reducer';
import sidebarReducer from './reducer/sidebar_reducer';
import courseVideosReducer from './reducer/courseVideosReducer';
import buddyReducer from './reducer/buddyReducer';
import authReducer from './reducer/auth_reducer';
import activityLogReducer from './reducer/activityLogReducer';
import notificationReducer from './reducer/notificationReducer';

const store = configureStore({
  reducer: {
    test: testReducer,
    theme: themeReducer,
    snackbar: snackbarReducer,
    offcanvas: offcanvasReducer,
    calendar: calendarReducer,
    sidebar: sidebarReducer,
    courseVideos: courseVideosReducer,
    buddies: buddyReducer,
    authReducers: authReducer,
    activityLogs: activityLogReducer,
    notifications: notificationReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
  devTools: import.meta.env.MODE !== 'production', // kalau Vite
});

export default store;
