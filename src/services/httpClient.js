import axios from 'axios';

// Create axios instance with default config
const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
httpClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Unauthorized - check for specific session expired message
          if (data?.message === 'Session expired or logged in elsewhere') {
            // Clear token and user data
            localStorage.removeItem('authToken');
            localStorage.removeItem('authUser');
            // Redirect to login with session expired message
            window.location.href = '/login?message=session_expired';
            return Promise.reject(new Error('Session expired. Please log in again.'));
          }
          // General unauthorized error - only redirect if not on login page
          if (!window.location.pathname.includes('/login')) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('authUser');
            window.location.href = '/login';
          }
          return Promise.reject(new Error('Authentication required. Please log in.'));
        case 403:
          // Forbidden
          return Promise.reject(new Error('You do not have permission to perform this action'));
        case 404:
          return Promise.reject(new Error('Resource not found'));
        case 422:
          // Validation error
          return Promise.reject(new Error(data.message || 'Validation failed'));
        case 500:
          return Promise.reject(new Error('Internal server error. Please try again later'));
        default:
          return Promise.reject(new Error(data.message || `Request failed with status ${status}`));
      }
    } else if (error.request) {
      // Network error
      return Promise.reject(new Error('Network error. Please check your connection and try again'));
    } else {
      // Other error
      return Promise.reject(new Error(error.message || 'An unexpected error occurred'));
    }
  }
);

export default httpClient;
