import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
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
  getDashboard: () => api.get('/auth/dashboard'),
};

export const loyaltyAPI = {
  getDashboard: () => api.get('/loyalty/dashboard'),
};

export const creditAPI = {
  getDashboard: () => api.get('/credit/dashboard'),
  recordPayment: (data) => api.post('/credit/payment', data),
};

export const reorderAPI = {
  getSuggestions: () => api.get('/reorder/suggestions'),
  createReorder: (data) => api.post('/reorder/create', data),
};

export const cartAPI = {
  getCart: () => api.get('/cart'),
  addItem: (data) => api.post('/cart/add', data),
  updateItem: (data) => api.put('/cart/update', data),
  removeItem: (productId) => api.delete(`/cart/remove/${productId}`),
  checkout: () => api.post('/cart/checkout'),
};

export const analyticsAPI = {
  getDashboardSummary: () => api.get('/analytics/dashboard-summary'),
  getRegionDemand: (params) => api.get('/analytics/region-demand', { params }),
  getSeasonalTrend: (params) => api.get('/analytics/seasonal-trend', { params }),
  getTopProducts: (params) => api.get('/analytics/top-products', { params }),
  getWarehouseOverview: () => api.get('/analytics/warehouse-overview'),
  getWarehouseSuggestions: () => api.get('/analytics/warehouse-suggestions'),
  getChurnRisk: (params) => api.get('/analytics/churn-risk', { params }),
};

export const trendAPI = {
  getTrending: (params) => api.get('/trends/trending', { params }),
  getAnalysis: (productId) => api.get(`/trends/analysis/${productId}`),
  getCatalog: (params) => api.get('/trends/catalog', { params }),
};

export default api;
