import httpClient from './httpClient';

class CalendarService {
  async getAllEvents() {
    const response = await httpClient.get('/calendar/events');
    return response.data;
  }

  async getEventById(id) {
    const response = await httpClient.get(`/calendar/events/${id}`);
    return response.data;
  }

  async createEvent(eventData) {
    const response = await httpClient.post('/calendar/events', eventData);
    return response.data;
  }

  async updateEvent(id, eventData) {
    const response = await httpClient.put(`/calendar/events/${id}`, eventData);
    return response.data;
  }

  async deleteEvent(id) {
    const response = await httpClient.delete(`/calendar/events/${id}`);
    return response.data;
  }

  async getEventsByDateRange(startDate, endDate) {
    const response = await httpClient.get('/calendar/events', {
      params: { startDate, endDate },
    });
    return response.data;
  }

  async getEventsByType(type) {
    const response = await httpClient.get('/calendar/events', {
      params: { type },
    });
    return response.data;
  }

  async getUpcomingEvents(limit = 10) {
    const response = await httpClient.get('/calendar/events/upcoming', {
      params: { limit },
    });
    return response.data;
  }
}

export default new CalendarService();
