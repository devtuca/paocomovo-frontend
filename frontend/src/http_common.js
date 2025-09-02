import axios from 'axios';
import AuthService from '@/service/AuthService';

const http = axios.create({
  baseURL: 'http://localhost:8080', // ou sua URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor adiciona token automaticamente
http.interceptors.request.use(config => {
  const token = AuthService.getToken();
  console.log('token: ' + token)
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

export default http;
