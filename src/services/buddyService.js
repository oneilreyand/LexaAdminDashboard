import httpClient from './httpClient';

class BuddyService {
  async getAllBuddies() {
    const response = await httpClient.get('/buddies');
    return response.data;
  }

  async getBuddyById(id) {
    const response = await httpClient.get(`/buddies/${id}`);
    return response.data;
  }

  async createBuddy(buddyData) {
    const response = await httpClient.post('/buddies', buddyData);
    return response.data;
  }

  async updateBuddy(id, buddyData) {
    const response = await httpClient.put(`/buddies/${id}`, buddyData);
    return response.data;
  }

  async deleteBuddy(id) {
    const response = await httpClient.delete(`/buddies/${id}`);
    return response.data;
  }

  async getBuddyAnalytics(id) {
    const response = await httpClient.get(`/buddies/${id}/analytics`);
    return response.data;
  }

  async getBuddyVideos(id) {
    const response = await httpClient.get(`/buddies/${id}/videos`);
    return response.data;
  }

  async getBuddyProjects(id) {
    const response = await httpClient.get(`/buddies/${id}/projects`);
    return response.data;
  }
}

export default new BuddyService();
