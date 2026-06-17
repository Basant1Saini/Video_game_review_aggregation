import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const gamesAPI = {
  getAll: (params) => api.get('/games', { params }),
  getOne: (id) => api.get(`/games/${id}`),
  create: (data) => api.post('/games', data),
  update: (id, data) => api.put(`/games/${id}`, data),
  remove: (id) => api.delete(`/games/${id}`),
};

export const reviewsAPI = {
  getAll: (gameId, params) => api.get(`/games/${gameId}/reviews`, { params }),
  create: (gameId, data) => api.post(`/games/${gameId}/reviews`, data),
  update: (gameId, reviewId, data) => api.put(`/games/${gameId}/reviews/${reviewId}`, data),
  remove: (gameId, reviewId) => api.delete(`/games/${gameId}/reviews/${reviewId}`),
};

export default api;
