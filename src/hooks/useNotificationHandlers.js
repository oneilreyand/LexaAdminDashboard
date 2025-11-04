import { useDispatch } from 'react-redux';
import { sendNotification, sendMulticastNotification, sendTopicNotification } from '../store/action/notificationActions';
import useSnackbar from './useSnackbar';

const useNotificationHandlers = () => {
  const dispatch = useDispatch();
  const { showSuccess, showError } = useSnackbar();

  const handleSendSingle = async (singleToken, singleTitle, singleBody, setSingleToken, setSingleTitle, setSingleBody) => {
    if (!singleToken || !singleTitle || !singleBody) {
      showError('Please fill in all fields for single device notification');
      return;
    }

    try {
      await dispatch(sendNotification(singleToken, singleTitle, singleBody));
      showSuccess('Notification sent successfully!');
      // Clear form
      setSingleToken('');
      setSingleTitle('');
      setSingleBody('');
    } catch {
      showError('Failed to send notification');
    }
  };

  const handleSendMulticast = async (multicastTokens, multicastTitle, multicastBody, setMulticastTokens, setMulticastTitle, setMulticastBody) => {
    if (!multicastTokens || !multicastTitle || !multicastBody) {
      showError('Please fill in all fields for multicast notification');
      return;
    }

    const tokens = multicastTokens.split(',').map(token => token.trim()).filter(token => token);
    if (tokens.length === 0) {
      showError('Please provide at least one valid token');
      return;
    }

    try {
      await dispatch(sendMulticastNotification(tokens, multicastTitle, multicastBody));
      showSuccess(`Notification sent to ${tokens.length} devices!`);
      // Clear form
      setMulticastTokens('');
      setMulticastTitle('');
      setMulticastBody('');
    } catch {
      showError('Failed to send multicast notification');
    }
  };

  const handleSendTopic = async (topicName, topicTitle, topicBody, setTopicName, setTopicTitle, setTopicBody) => {
    if (!topicName || !topicTitle || !topicBody) {
      showError('Please fill in all fields for topic notification');
      return;
    }

    try {
      await dispatch(sendTopicNotification(topicName, topicTitle, topicBody));
      showSuccess('Topic notification sent successfully!');
      // Clear form
      setTopicName('');
      setTopicTitle('');
      setTopicBody('');
    } catch {
      showError('Failed to send topic notification');
    }
  };

  return {
    handleSendSingle,
    handleSendMulticast,
    handleSendTopic,
  };
};

export default useNotificationHandlers;
