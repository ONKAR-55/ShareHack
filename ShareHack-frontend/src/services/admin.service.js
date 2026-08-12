import api from './api';

export const adminService = {
  getDashboardStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  getUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },

  updateUser: async (id, data) => {
    const response = await api.patch(`/admin/users/${id}`, data);
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  getPendingContent: async () => {
    const response = await api.get('/admin/pending-content');
    return response.data;
  },

  updateContentStatus: async (type, id, status) => {
    const response = await api.patch(`/admin/content/${type}/${id}/status`, { status });
    return response.data;
  }
};
