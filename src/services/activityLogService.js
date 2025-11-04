import httpClient from './httpClient';
import authService from './authService';

class ActivityLogService {
  async getMyActivityLogs() {
    const userId = authService.getUserIdFromToken();
    if (!userId) {
      throw new Error('User not authenticated');
    }
    const response = await httpClient.get(`/users/activity-logs/${userId}`);
    return response.data;
  }
}

export default new ActivityLogService();
