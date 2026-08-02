import api from './api';

export const playbooksService = {
  getPlaybooks: async (params = {}) => {
    const response = await api.get('/playbooks', { params });
    return response.data;
  },

  getPlaybookBySlug: async (slug) => {
    const response = await api.get(`/playbooks/${slug}`);
    return response.data;
  },

  createPlaybook: async (playbookData) => {
    const response = await api.post('/playbooks', playbookData);
    return response.data;
  },

  updatePlaybook: async (id, playbookData) => {
    const response = await api.patch(`/playbooks/${id}`, playbookData);
    return response.data;
  },

  deletePlaybook: async (id) => {
    const response = await api.delete(`/playbooks/${id}`);
    return response.data;
  }
};
