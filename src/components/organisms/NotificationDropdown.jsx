import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Bell, Check, X, Send, Users, Hash, Trash2 } from 'lucide-react';
import { markNotificationRead, markAllNotificationsRead, clearNotifications, clearNotification } from '../../store/action/notificationActions';
import useNotificationHandlers from '../../hooks/useNotificationHandlers';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import Label from '../atoms/Label';

const NotificationDropdown = ({ isOpen, onClose }) => {
  const { notifications, unreadCount, loading, lastSendResult } = useSelector(state => state.notifications);
  const dispatch = useDispatch();
  const dropdownRef = useRef(null);
  const { handleSendSingle, handleSendMulticast, handleSendTopic } = useNotificationHandlers();

  // Quick send form state
  const [showQuickSend, setShowQuickSend] = useState(false);
  const [quickToken, setQuickToken] = useState('');
  const [quickTitle, setQuickTitle] = useState('');
  const [quickBody, setQuickBody] = useState('');
  const [sendType, setSendType] = useState('single'); // 'single', 'multicast', 'topic'

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleMarkAsRead = (id) => {
    dispatch(markNotificationRead(id));
  };

  const handleMarkAllAsRead = () => {
    dispatch(markAllNotificationsRead());
  };

  const handleClearAll = () => {
    dispatch(clearNotifications());
  };

  const handleClearNotification = (id) => {
    dispatch(clearNotification(id));
  };

  const handleQuickSend = () => {
    if (sendType === 'single') {
      handleSendSingle(quickToken, quickTitle, quickBody, setQuickToken, setQuickTitle, setQuickBody);
    } else if (sendType === 'multicast') {
      handleSendMulticast(quickToken, quickTitle, quickBody, setQuickToken, setQuickTitle, setQuickBody);
    } else if (sendType === 'topic') {
      handleSendTopic(quickToken, quickTitle, quickBody, setQuickToken, setQuickTitle, setQuickBody);
    }
  };

  const handleClearQuickSend = () => {
    setSendType('single');
    setQuickToken('');
    setQuickTitle('');
    setQuickBody('');
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 top-full mt-2 w-96 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50 max-h-[32rem] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="small"
              onClick={handleMarkAllAsRead}
              className="text-xs"
            >
              Mark all read
            </Button>
          )}
          {notifications.length > 0 && (
            <Button
              variant="primary"
              size="small"
              styleType="outline"
              onClick={handleClearAll}
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white focus:outline-none"
            >
              Clear all
            </Button>
          )}
        </div>
      </div>

      {/* Quick Send Form */}
      {showQuickSend && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setSendType('single')}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                sendType === 'single' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Send className="w-3 h-3" />
              Single
            </button>
            <button
              onClick={() => setSendType('multicast')}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                sendType === 'multicast' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Users className="w-3 h-3" />
              Multi
            </button>
            <button
              onClick={() => setSendType('topic')}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                sendType === 'topic' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Hash className="w-3 h-3" />
              Topic
            </button>
          </div>

          <div className="space-y-2">
            <div>
              <Label htmlFor="quickToken" className="text-xs">
                {sendType === 'single' ? 'FCM Token' : sendType === 'multicast' ? 'Tokens (comma-separated)' : 'Topic Name'}
              </Label>
              <Input
                id="quickToken"
                type="text"
                placeholder={sendType === 'single' ? 'Enter FCM token' : sendType === 'multicast' ? 'token1, token2' : 'news, updates'}
                value={quickToken}
                onChange={(e) => setQuickToken(e.target.value)}
                className="text-xs h-8"
              />
            </div>
            <div>
              <Label htmlFor="quickTitle" className="text-xs">Title</Label>
              <Input
                id="quickTitle"
                type="text"
                placeholder="Notification title"
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                className="text-xs h-8"
              />
            </div>
            <div>
              <Label htmlFor="quickBody" className="text-xs">Message</Label>
              <Input
                id="quickBody"
                type="text"
                placeholder="Notification message"
                value={quickBody}
                onChange={(e) => setQuickBody(e.target.value)}
                className="text-xs h-8"
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleQuickSend}
                disabled={loading}
                className="flex-1 text-xs h-8"
              >
                {loading ? 'Sending...' : `Send ${sendType === 'single' ? 'Single' : sendType === 'multicast' ? 'Multi' : 'Topic'}`}
              </Button>
              <Button
                onClick={handleClearQuickSend}
                variant="ghost"
                className="text-xs h-8 px-3"
                title="Clear form"
              >
                Clear
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className={`${showQuickSend ? 'max-h-64' : 'max-h-80'} overflow-y-auto`}>
        {notifications.length === 0 ? (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No notifications yet</p>
            <p className="text-xs mt-2">Use the send button above to create notifications</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                  !notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm truncate">
                      {notification.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1 line-clamp-2">
                      {notification.body}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      {formatTimestamp(notification.timestamp)}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="p-1 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                        title="Mark as read"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleClearNotification(notification.id)}
                      className="p-1 text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
                      title="Clear notification"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Last Send Result */}
      {lastSendResult && (
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Last Send Result:</p>
          <pre className="text-xs bg-white dark:bg-gray-800 p-2 rounded overflow-x-auto max-h-20 overflow-y-auto">
            {JSON.stringify(lastSendResult, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
