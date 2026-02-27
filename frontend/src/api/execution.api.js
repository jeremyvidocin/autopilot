import api from './axios';

export const executionApi = {
  getAll: () => api.get('/executions'),
  getById: (id) => api.get(`/executions/${id}`),
};
