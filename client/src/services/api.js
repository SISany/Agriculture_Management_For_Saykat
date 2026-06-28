import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  getFarmers: () => api.get('/auth/farmers')
};

export const productAPI = {
  create: (data) => api.post('/products', data),
  getAll: (params) => api.get('/products', { params }),
  getFarmerProducts: () => api.get('/products/farmer'),
  getById: (id) => api.get(`/products/${id}`),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  getDashboard: () => api.get('/products/dashboard')
};

export const chatAPI = {
  sendMessage: (data) => api.post('/chat/send', data),
  getConversations: () => api.get('/chat/conversations'),
  getMessages: (userId) => api.get(`/chat/${userId}`),
  getUnreadCount: () => api.get('/chat/unread')
};

export default api;
