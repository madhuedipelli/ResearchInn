import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

export const reportApi = {
  getAll: () => api.get('/reports'),
  getOrdered: () => api.get('/reports/ordered'),
  search: (q) => api.get(`/reports/search?q=${q}`),
  create: (report) => api.post('/reports', report),
  triggerBatch: () => api.post('/reports/batch-process'),
};

export const projectApi = {
  getAll: () => api.get('/projects'),
  create: (project) => api.post('/projects', project),
  apply: (projectId, application) => api.post(`/projects/${projectId}/apply`, application),
};

export default api;
