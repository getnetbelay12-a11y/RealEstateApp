import axios from 'axios';

const BASE_URL = 'http://10.0.2.2:5001'; // Android emulator
// const BASE_URL = 'http://localhost:5001'; // iOS simulator

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const apiKey = 'your-api-key-here';
  config.headers['x-api-key'] = apiKey;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Properties
export const propertyApi = {
  getAll: (params) => api.get('/api/properties', { params }),
  getById: (id) => api.get(`/api/properties/${id}`),
  create: (data) => api.post('/api/properties', data),
  update: (id, data) => api.put(`/api/properties/${id}`, data),
  delete: (id) => api.delete(`/api/properties/${id}`),
  search: (params) => api.get('/api/properties/search', { params }),
};

// Customers
export const customerApi = {
  getAll: (params) => api.get('/api/customers', { params }),
  getById: (id) => api.get(`/api/customers/${id}`),
  create: (data) => api.post('/api/customers', data),
  update: (id, data) => api.put(`/api/customers/${id}`, data),
};

// Leads
export const leadApi = {
  getAll: (params) => api.get('/api/leads', { params }),
  getById: (id) => api.get(`/api/leads/${id}`),
  create: (data) => api.post('/api/leads', data),
  update: (id, data) => api.put(`/api/leads/${id}`, data),
  assign: (id, agentId) => api.post(`/api/leads/${id}/assign`, { agentId }),
  convert: (id) => api.post(`/api/leads/${id}/convert`),
};

// Inquiries
export const inquiryApi = {
  getAll: (params) => api.get('/api/inquiries', { params }),
  create: (data) => api.post('/api/inquiries', data),
  update: (id, data) => api.put(`/api/inquiries/${id}`, data),
  assign: (id, agentId) => api.post(`/api/inquiries/${id}/assign`, { agentId }),
};

// Transactions
export const transactionApi = {
  getAll: (params) => api.get('/api/transactions', { params }),
  getById: (id) => api.get(`/api/transactions/${id}`),
  create: (data) => api.post('/api/transactions', data),
  updateStatus: (id, status, notes) => api.patch(`/api/transactions/${id}/status`, { status, notes }),
  recordPayment: (id, data) => api.post(`/api/transactions/${id}/payment`, data),
  getCommissions: (params) => api.get('/api/transactions/commissions', { params }),
};

// Agent Dashboard
export const dashboardApi = {
  getStats: () => api.get('/api/dashboard/stats'),
  getAgentStats: (agentId) => api.get(`/api/dashboard/agent/${agentId}`),
  getRecentActivity: () => api.get('/api/dashboard/activity'),
  getPerformance: (params) => api.get('/api/dashboard/performance', { params }),
};

export default api;
