import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // Load safety requirement
});

export const getHealth = () => api.get('/health');
export const getAnalytics = () => api.get('/analytics');
export const predictCampaign = (data) => api.post('/predict', data);

export default api;
