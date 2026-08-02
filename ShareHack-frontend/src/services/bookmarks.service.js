import api from './api';

export const bookmarksService = {
  getBookmarks: async () => {
    const response = await api.get('/bookmarks');
    return response.data;
  },

  addBookmark: async (type, id) => {
    const response = await api.post(`/bookmarks/${type}/${id}`);
    return response.data;
  },

  removeBookmark: async (type, id) => {
    const response = await api.delete(`/bookmarks/${type}/${id}`);
    return response.data;
  }
};
