import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const jobService = {
  async getAll() {
    const response = await api.get('/api/v1/jobs/');
    return response.data;
  },

  async create(jobData: any) {
    const response = await api.post('/api/v1/jobs/', jobData);
    return response.data;
  },

  async run(id: number) {
    const response = await api.post(`/api/v1/jobs/${id}/run`);
    return response.data;
  },

  async getResults(id: number) {
    const response = await api.get(`/api/v1/jobs/${id}/results`);
    return response.data;
  }
};

export default api;
