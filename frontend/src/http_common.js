import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const http = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 segundos
});

// Interceptor para requisições
http.interceptors.request.use(
  (config) => {
    console.log('Fazendo requisição para:', config.baseURL + config.url);
    return config;
  },
  (error) => {
    console.error('Erro na requisição:', error);
    return Promise.reject(error);
  }
);

// Interceptor para respostas
http.interceptors.response.use(
  (response) => {
    console.log('Resposta recebida:', response.data);
    return response;
  },
  (error) => {
    console.error('Erro na resposta:', error);
    
    if (error.code === 'ERR_NETWORK') {
      console.error('❌ Erro de rede - Verifique se o backend está rodando na porta 8080');
    }
    
    return Promise.reject(error);
  }
);

export default http;