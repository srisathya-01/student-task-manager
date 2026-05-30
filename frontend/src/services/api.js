import axios from 'axios';

/**
 * api.js — Axios instance with JWT authentication interceptors.
 *
 * Two interceptors:
 *  1. REQUEST interceptor: automatically attaches "Authorization: Bearer <token>"
 *     to every outgoing request. No need to manually add headers anywhere.
 *
 *  2. RESPONSE interceptor: if any request returns 401 (Unauthorized),
 *     the token has expired — automatically log the user out and redirect to /login.
 */

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,  // 10 seconds
});

// REQUEST interceptor — attach JWT to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE interceptor — handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clean up and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================
// Auth API
// ============================================
export const authApi = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
};

// ============================================
// Tasks API
// ============================================
export const tasksApi = {
  /**
   * Get tasks with optional filters and pagination.
   * @param {object} params - { status, priority, search, page, size, sortBy, sortDir }
   */
  getAll: (params = {}) => api.get('/api/tasks', { params }),

  getById: (id) => api.get(`/api/tasks/${id}`),

  create: (data) => api.post('/api/tasks', data),

  update: (id, data) => api.put(`/api/tasks/${id}`, data),

  delete: (id) => api.delete(`/api/tasks/${id}`),

  getStats: () => api.get('/api/tasks/stats'),
};

export default api;
