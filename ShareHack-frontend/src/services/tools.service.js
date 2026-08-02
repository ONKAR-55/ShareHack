import api from './api';

export const toolsService = {
  getTools: async (params = {}) => {
    const response = await api.get('/tools', { params });
    return response.data;
  },

  getToolBySlug: async (slug) => {
    const response = await api.get(`/tools/${slug}`);
    return response.data;
  },

  createTool: async (toolData) => {
    const response = await api.post('/tools', toolData);
    return response.data;
  },

  updateTool: async (id, toolData) => {
    const response = await api.patch(`/tools/${id}`, toolData);
    return response.data;
  },

  deleteTool: async (id) => {
    const response = await api.delete(`/tools/${id}`);
    return response.data;
  }
};
