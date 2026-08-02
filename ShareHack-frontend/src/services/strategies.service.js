import api from './api';

export const strategiesService = {
  getStrategies: async (params = {}) => {
    const response = await api.get('/strategies', { params });
    return response.data;
  },

  getStrategyBySlug: async (slug) => {
    const response = await api.get(`/strategies/${slug}`);
    return response.data;
  },

  createStrategy: async (strategyData) => {
    const response = await api.post('/strategies', strategyData);
    return response.data;
  },

  updateStrategy: async (id, strategyData) => {
    const response = await api.patch(`/strategies/${id}`, strategyData);
    return response.data;
  },

  deleteStrategy: async (id) => {
    const response = await api.delete(`/strategies/${id}`);
    return response.data;
  }
};
