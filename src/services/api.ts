import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
});

export const apiService = {
  checkBackend: async () => {
    try {
      const response = await api.get('/');
      return response.data;
    } catch (error) {
      throw new Error('Backend server is not running.');
    }
  },

  connectLinkedIn: () => {
    window.location.href = `${API_URL}/auth/linkedin`;
  },

  generatePost: async (topic: string) => {
    try {
      const response = await api.post('/generate-post', { topic });
      return response.data;
    } catch (error) {
      throw new Error('Something went wrong while generating the post.');
    }
  },
};
