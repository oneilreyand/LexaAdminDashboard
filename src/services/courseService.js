import httpClient from './httpClient';

class CourseService {
  async getAllCourses() {
    const response = await httpClient.get('/courses');
    return response.data;
  }

  async getCourseById(id) {
    const response = await httpClient.get(`/courses/${id}`);
    return response.data;
  }

  async createCourse(courseData) {
    const response = await httpClient.post('/courses', courseData);
    return response.data;
  }

  async updateCourse(id, courseData) {
    const response = await httpClient.put(`/courses/${id}`, courseData);
    return response.data;
  }

  async deleteCourse(id) {
    const response = await httpClient.delete(`/courses/${id}`);
    return response.data;
  }

  async getCourseVideos(courseId) {
    const response = await httpClient.get(`/courses/${courseId}/videos`);
    return response.data;
  }

  async enrollInCourse(courseId) {
    const response = await httpClient.post(`/courses/${courseId}/enroll`);
    return response.data;
  }

  async unenrollFromCourse(courseId) {
    const response = await httpClient.delete(`/courses/${courseId}/enroll`);
    return response.data;
  }

  async getUserProgress(courseId) {
    const response = await httpClient.get(`/courses/${courseId}/progress`);
    return response.data;
  }

  async updateProgress(courseId, videoId, progress) {
    const response = await httpClient.put(`/courses/${courseId}/videos/${videoId}/progress`, {
      progress,
    });
    return response.data;
  }
}

export default new CourseService();
