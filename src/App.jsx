import './App.css'
import {useEffect, useRef, useState} from 'react'
import Router from './router'
import useOnline from './hooks/useOnline';
import useSnackbar from './hooks/useSnackbar';
import { useDispatch } from 'react-redux';
import { initAuth } from './store/action/authActions';
import { loadNotificationsFromStorage, addNotification } from './store/action/notificationActions';


function App() {
  const dispatch = useDispatch();
  const [isOfflineModalOpen, setIsOfflineModalOpen] = useState(false);

  const { isOnline } = useOnline();
  const prevOnlineRef = useRef(navigator.onLine);
  const { showWarning, showSuccess } = useSnackbar();

  useEffect(() => {
    dispatch(initAuth());
    dispatch(loadNotificationsFromStorage());

    // Register service worker for FCM
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/firebase-messaging-sw.js')
        .then((registration) => {
          console.log('Service Worker registered successfully:', registration);
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });
    }
  }, [dispatch]);

  useEffect(() => {
    if (!isOnline && prevOnlineRef.current) {
      showWarning("Koneksi internet terputus");
      setIsOfflineModalOpen(true);
      dispatch(addNotification({
        title: 'Network Disconnected',
        message: 'Your internet connection has been lost. Some features may not work properly.',
        type: 'error',
      }));
    } else if (isOnline && !prevOnlineRef.current) {
      showSuccess("Koneksi internet tersambung kembali");
      setIsOfflineModalOpen(false);
      dispatch(addNotification({
        title: 'Network Reconnected',
        message: 'Your internet connection has been restored.',
        type: 'success',
      }));
    }
    prevOnlineRef.current = isOnline;
  }, [isOnline, showWarning, showSuccess, dispatch]);

  return (
    <>
      <Router/>
      {/* Offline Modal */}
      {isOfflineModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-md mx-4">
            <div className="flex items-center mb-4">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Koneksi Terputus
                </h3>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Koneksi internet Anda terputus. Anda tidak dapat melakukan aktivitas sampai koneksi tersambung kembali.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
