import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import useNotificationHandlers from '../hooks/useNotificationHandlers';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import Card from '../components/atoms/Card';
import Label from '../components/atoms/Label';
import { Send, Users, Hash, Bell, AlertCircle, CheckCircle } from 'lucide-react';

const NotificationPage = () => {
  const { loading, lastSendResult } = useSelector(state => state.notifications);
  const { handleSendSingle, handleSendMulticast, handleSendTopic } = useNotificationHandlers();

  // Single device notification
  const [singleToken, setSingleToken] = useState('');
  const [singleTitle, setSingleTitle] = useState('');
  const [singleBody, setSingleBody] = useState('');

  // Multicast notification
  const [multicastTokens, setMulticastTokens] = useState('');
  const [multicastTitle, setMulticastTitle] = useState('');
  const [multicastBody, setMulticastBody] = useState('');

  // Topic notification
  const [topicName, setTopicName] = useState('');
  const [topicTitle, setTopicTitle] = useState('');
  const [topicBody, setTopicBody] = useState('');

  const onHandleSendSingle = () => {
    handleSendSingle(singleToken, singleTitle, singleBody, setSingleToken, setSingleTitle, setSingleBody);
  };

  const onHandleSendMulticast = () => {
    handleSendMulticast(multicastTokens, multicastTitle, multicastBody, setMulticastTokens, setMulticastTitle, setMulticastBody);
  };

  const onHandleSendTopic = () => {
    handleSendTopic(topicName, topicTitle, topicBody, setTopicName, setTopicTitle, setTopicBody);
  };

  // Function to test notification interactions
  const handleTestClick = (type) => {
    console.log(`Notification ${type} test clicked`)
  }

  // Move code examples into strings so JSX parser tidak kebingungan
  const importSnippet = `import { useSelector } from 'react-redux';
import useNotificationHandlers from '../hooks/useNotificationHandlers';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import Card from '../components/atoms/Card';
import Label from '../components/atoms/Label';`

  const usageSnippet = `const NotificationComponent = () => {
  const { loading, lastSendResult } = useSelector(state => state.notifications);
  const { handleSendSingle, handleSendMulticast, handleSendTopic } = useNotificationHandlers();

  const [token, setToken] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const sendNotification = () => {
    handleSendSingle(token, title, body, setToken, setTitle, setBody);
  };

  return (
    <div>
      <Input
        value={token}
        onChange={(e) => setToken(e.target.value)}
        placeholder="FCM Token"
      />
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Notification Title"
      />
      <Input
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Notification Body"
      />
      <Button onClick={sendNotification} disabled={loading}>
        {loading ? 'Sending...' : 'Send Notification'}
      </Button>
    </div>
  );
};`

  const backendSnippet = `// POST /api/notifications/send
{
  "type": "single", // "single", "multicast", or "topic"
  "token": "fcm_token_here", // for single notifications
  "tokens": ["token1", "token2"], // for multicast
  "topic": "news", // for topic notifications
  "title": "Notification Title",
  "body": "Notification Body",
  "data": { // optional additional data
    "customKey": "customValue"
  }
}`

  return (
    <div className="h-full">
      <div className="space-y-8 p-6 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            Firebase Notifications Documentation
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Send push notifications via Firebase Cloud Messaging (FCM)
          </p>
        </div>

        {/* Quick Demo */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-800 dark:text-blue-300 mb-4">
            Quick Demo
          </h2>
          <div className="space-y-6">
            {/* Notification Types */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-2">Notification Types</h3>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant="primary"
                  onClick={() => handleTestClick('single')}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Single Device
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleTestClick('multicast')}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Multiple Devices
                </Button>
                <Button
                  variant="success"
                  onClick={() => handleTestClick('topic')}
                >
                  <Hash className="w-4 h-4 mr-2" />
                  Topic Subscribers
                </Button>
              </div>
            </div>

            {/* Status Indicators */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-2">Status Indicators</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle className="w-5 h-5" />
                  <span>Success</span>
                </div>
                <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400">
                  <AlertCircle className="w-5 h-5" />
                  <span>Loading</span>
                </div>
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                  <AlertCircle className="w-5 h-5" />
                  <span>Error</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Types Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
            Notification Types
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Single Device */}
            <div className="border border-blue-200 dark:border-blue-800 rounded-lg p-4 bg-blue-50 dark:bg-blue-900/20">
              <div className="flex items-center mb-3">
                <Send className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-3" />
                <span className="font-medium text-blue-800 dark:text-blue-300">Single Device</span>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
                Send notification to a specific FCM token
              </p>
              <ul className="text-xs text-blue-600 dark:text-blue-500 space-y-1">
                <li>• Direct token targeting</li>
                <li>• Immediate delivery</li>
                <li>• User-specific messages</li>
              </ul>
            </div>

            {/* Multicast */}
            <div className="border border-green-200 dark:border-green-800 rounded-lg p-4 bg-green-50 dark:bg-green-900/20">
              <div className="flex items-center mb-3">
                <Users className="w-6 h-6 text-green-600 dark:text-green-400 mr-3" />
                <span className="font-medium text-green-800 dark:text-green-300">Multiple Devices</span>
              </div>
              <p className="text-sm text-green-700 dark:text-green-400 mb-3">
                Send to multiple FCM tokens simultaneously
              </p>
              <ul className="text-xs text-green-600 dark:text-green-500 space-y-1">
                <li>• Bulk messaging</li>
                <li>• Group notifications</li>
                <li>• Up to 500 tokens</li>
              </ul>
            </div>

            {/* Topic */}
            <div className="border border-purple-200 dark:border-purple-800 rounded-lg p-4 bg-purple-50 dark:bg-purple-900/20">
              <div className="flex items-center mb-3">
                <Hash className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-3" />
                <span className="font-medium text-purple-800 dark:text-purple-300">Topic Subscribers</span>
              </div>
              <p className="text-sm text-purple-700 dark:text-purple-400 mb-3">
                Send to all devices subscribed to a topic
              </p>
              <ul className="text-xs text-purple-600 dark:text-purple-500 space-y-1">
                <li>• Broadcast messaging</li>
                <li>• Category-based delivery</li>
                <li>• Dynamic subscriptions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Usage Documentation */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Cara Penggunaan
          </h2>

          <div className="space-y-6">
            {/* Basic Usage */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                1. Import Dependencies
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{importSnippet}</code>
              </pre>
            </div>

            {/* Component Usage */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                2. Implementasi dalam Component
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{usageSnippet}</code>
              </pre>
            </div>

            {/* Backend Integration */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                3. Backend API Integration
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{backendSnippet}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* API Reference */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            API Reference
          </h2>

          <div className="space-y-4">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Hooks
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>useNotificationHandlers</code> - Provides notification sending functions</li>
                <li><code>handleSendSingle(token, title, body, setters)</code> - Send to single device</li>
                <li><code>handleSendMulticast(tokens, title, body, setters)</code> - Send to multiple devices</li>
                <li><code>handleSendTopic(topic, title, body, setters)</code> - Send to topic subscribers</li>
              </ul>
            </div>

            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Redux State
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>notifications.loading</code> - Loading state for send operations</li>
                <li><code>notifications.lastSendResult</code> - Result of last send operation</li>
                <li><code>notifications.notifications</code> - Array of received notifications</li>
                <li><code>notifications.unreadCount</code> - Number of unread notifications</li>
              </ul>
            </div>

            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                Firebase Services
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>requestPermission()</code> - Request notification permission and get FCM token</li>
                <li><code>sendFCMTokenToBackend(token)</code> - Send token to backend for storage</li>
                <li><code>setupMessageListener(dispatch)</code> - Handle incoming notifications</li>
                <li><code>subscribeToTopic(topic)</code> - Subscribe device to topic (server-side)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Demo Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
            Interactive Demo
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Test Firebase notification sending functionality below. Make sure your Firebase configuration is properly set up.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Single Device Notification */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Send to Single Device</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="singleToken">FCM Token</Label>
              <Input
                id="singleToken"
                type="text"
                placeholder="Enter FCM token"
                value={singleToken}
                onChange={(e) => setSingleToken(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="singleTitle">Title</Label>
              <Input
                id="singleTitle"
                type="text"
                placeholder="Notification title"
                value={singleTitle}
                onChange={(e) => setSingleTitle(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="singleBody">Message</Label>
              <Input
                id="singleBody"
                type="text"
                placeholder="Notification message"
                value={singleBody}
                onChange={(e) => setSingleBody(e.target.value)}
              />
            </div>
            <Button
              onClick={onHandleSendSingle}
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Sending...' : 'Send Notification'}
            </Button>
          </div>
        </Card>

        {/* Multicast Notification */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Send to Multiple Devices</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="multicastTokens">FCM Tokens (comma-separated)</Label>
              <Input
                id="multicastTokens"
                type="text"
                placeholder="token1, token2, token3"
                value={multicastTokens}
                onChange={(e) => setMulticastTokens(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="multicastTitle">Title</Label>
              <Input
                id="multicastTitle"
                type="text"
                placeholder="Notification title"
                value={multicastTitle}
                onChange={(e) => setMulticastTitle(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="multicastBody">Message</Label>
              <Input
                id="multicastBody"
                type="text"
                placeholder="Notification message"
                value={multicastBody}
                onChange={(e) => setMulticastBody(e.target.value)}
              />
            </div>
            <Button
              onClick={onHandleSendMulticast}
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Sending...' : 'Send to Multiple Devices'}
            </Button>
          </div>
        </Card>

        {/* Topic Notification */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Send to Topic Subscribers</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="topicName">Topic Name</Label>
              <Input
                id="topicName"
                type="text"
                placeholder="e.g., news, updates, promotions"
                value={topicName}
                onChange={(e) => setTopicName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="topicTitle">Title</Label>
              <Input
                id="topicTitle"
                type="text"
                placeholder="Notification title"
                value={topicTitle}
                onChange={(e) => setTopicTitle(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="topicBody">Message</Label>
              <Input
                id="topicBody"
                type="text"
                placeholder="Notification message"
                value={topicBody}
                onChange={(e) => setTopicBody(e.target.value)}
              />
            </div>
            <Button
              onClick={onHandleSendTopic}
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Sending...' : 'Send to Topic'}
            </Button>
          </div>
            </Card>
          </div>

          {/* Result Display */}
          {lastSendResult && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Last Send Result</h2>
              <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm">
                {JSON.stringify(lastSendResult, null, 2)}
              </pre>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationPage;
