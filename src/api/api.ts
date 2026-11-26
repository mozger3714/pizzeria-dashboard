import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 0,
});

api.interceptors.request.use((config) => {
  console.log('API request', config.url);
  return config;
});

export default api;
