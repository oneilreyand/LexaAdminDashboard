import httpClient from './httpClient';

class AuthService {
  async login(email, password) {
    const response = await httpClient.post('/users/login', {
      email,
      password,
    });
    return response.data;
  }

  async getAllUsers() {
    const response = await httpClient.get('/users');
    return response.data;
  }

  async getUserById(id) {
    const response = await httpClient.get(`/users/${id}`);
    return response.data;
  }

  async register(userData) {
    const response = await httpClient.post('/users/register', userData);
    return response.data;
  }

  async getCurrentUser() {
    const response = await httpClient.get('/users/me');
    return response.data;
  }

  async updateProfile(userData) {
    const response = await httpClient.put('/users/profile', userData);
    return response.data;
  }

  async updateUserById(userData) {
    const id = this.getUserIdFromToken();
    if (!id) {
      throw new Error('Unable to get user ID from token');
    }
    const response = await httpClient.put(`/users/${id}`, userData);
    return response.data;
  }

  async updateProfileById(id, userData) {
    const response = await httpClient.put(`/users/profile/${String(id)}`, userData);
    return response.data;
  }

  async logout() {
    try {
      // Call backend logout endpoint
      await httpClient.post('/users/logout');
    } catch (error) {
      console.error('Logout request failed:', error);
      // Continue with local cleanup even if backend call fails
    }
    // Clear local storage
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
  }

  getToken() {
    return localStorage.getItem('authToken');
  }

  getUser() {
    const user = localStorage.getItem('authUser');
    return user ? JSON.parse(user) : null;
  }

  getUserIdFromToken() {
    const token = this.getToken();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.userId || payload.id || null;
    } catch (error) {
      console.error(error)
      return null;
    }
  }

  setToken(token) {
    localStorage.setItem('authToken', token);
  }

  setUser(user) {
    localStorage.setItem('authUser', JSON.stringify(user));
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}

export default new AuthService();
