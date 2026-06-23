import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getToken = () => localStorage.getItem('crm_token');

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('crm_token');
      localStorage.removeItem('crm_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const registerUser = (payload) => api.post('/auth/register', payload);
export const loginUser = (payload) => api.post('/auth/login', payload);
export const getMe = () => api.get('/auth/me');
export const getOpportunities = (params) => api.get('/opportunities', { params });
export const getOpportunity = (id) => api.get(`/opportunities/${id}`);
export const createOpportunity = (payload) => api.post('/opportunities', payload);
export const updateOpportunity = (id, payload) => api.put(`/opportunities/${id}`, payload);
export const deleteOpportunity = (id) => api.delete(`/opportunities/${id}`);
export default api;
