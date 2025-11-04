import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function parseTimeToMinutes(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

export function doEventsOverlap(event1, event2) {
  const start1 = parseTimeToMinutes(event1.startTime);
  const end1 = parseTimeToMinutes(event1.endTime);
  const start2 = parseTimeToMinutes(event2.startTime);
  const end2 = parseTimeToMinutes(event2.endTime);
  return start1 < end2 && start2 < end1;
}

export function getEventTypeClasses(eventType) {
  const typeClasses = {
    business: 'bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 cursor-pointer',
    personal: 'bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 cursor-pointer',
    family: 'bg-purple-100 dark:bg-purple-800 text-purple-800 dark:text-purple-200 cursor-pointer',
    holiday: 'bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200 cursor-pointer',
    default: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 cursor-pointer'
  };
  return typeClasses[eventType] || typeClasses.default;
}

export function truncateText(text, wordLimit) {
  if (!text) return '';

  const words = text.split(' ');
  if (words.length <= wordLimit) {
    return text;
  }

  return words.slice(0, wordLimit).join(' ') + ' ...';
}

export function formatTimeAgo(dateString) {
  const now = new Date();
  const createdAt = new Date(dateString);
  const diffInMs = now - createdAt;
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInMinutes < 1) {
    return 'Just now';
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  } else if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  } else {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  }
}

export function getDeviceInfo() {
  const userAgent = navigator.userAgent;
  const platform = navigator.platform;

  // Detect device type
  let deviceType = 'Desktop';
  if (/Android/i.test(userAgent)) {
    deviceType = 'Android';
  } else if (/iPhone|iPad|iPod/i.test(userAgent)) {
    deviceType = 'iOS';
  } else if (/Windows/i.test(platform)) {
    deviceType = 'Windows';
  } else if (/Mac/i.test(platform)) {
    deviceType = 'macOS';
  } else if (/Linux/i.test(platform)) {
    deviceType = 'Linux';
  }

  // Detect browser
  let browser = 'Unknown';
  if (/Chrome/i.test(userAgent)) {
    browser = 'Chrome';
  } else if (/Firefox/i.test(userAgent)) {
    browser = 'Firefox';
  } else if (/Safari/i.test(userAgent)) {
    browser = 'Safari';
  } else if (/Edge/i.test(userAgent)) {
    browser = 'Edge';
  } else if (/Opera/i.test(userAgent)) {
    browser = 'Opera';
  }

  return {
    deviceType,
    browser,
    userAgent: userAgent.substring(0, 100), // Truncate for privacy
    platform
  };
}

// Encode data to base64
export function encodeData(data) {
  try {
    const jsonString = JSON.stringify(data);
    return btoa(encodeURIComponent(jsonString));
  } catch (error) {
    console.error('Error encoding data:', error);
    return null;
  }
}

// Decode data from base64
export function decodeData(encodedData) {
  try {
    const jsonString = decodeURIComponent(atob(encodedData));
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error decoding data:', error);
    return null;
  }
}
