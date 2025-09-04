import axios from 'axios';
import router from './router/index.js'; // Ajuste o caminho conforme sua estrutura

// =====================================
// OPÇÃO 1: INTERCEPTOR (RECOMENDADO)
// =====================================

const http = axios.create({
  baseURL: 'http://localhost:8080',
});

// Interceptor de REQUEST - adiciona token automaticamente (exceto rotas públicas)
http.interceptors.request.use(
  (config) => {
    // Lista de rotas que NÃO precisam de token
    const publicRoutes = ['/login', '/register', '/auth/login', '/auth/register', '/auth/validate'];
    
    // Verifica se a URL atual é uma rota pública
    const isPublicRoute = publicRoutes.some(route => config.url.includes(route));
    
    console.log('🔍 Request interceptor:', {
      url: config.url,
      method: config.method,
      isPublicRoute: isPublicRoute
    });
    
    if (isPublicRoute) {
      console.log('🔓 Rota pública - ignorando token');
      return config;
    }
    
    const token = localStorage.getItem('token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('✅ Token adicionado ao header');
    } else {
      console.log('❌ Token não encontrado - redirecionando para login');
      // Redireciona apenas se não estiver em rota pública
      if (router && router.currentRoute?.value?.path !== '/login') {
        router.push('/login');
      }
      return Promise.reject(new Error('Token não encontrado'));
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Erro no interceptor de request:', error);
    return Promise.reject(error);
  }
);

// Interceptor de RESPONSE - trata erros de autenticação
http.interceptors.response.use(
  (response) => {
    console.log('✅ Response sucesso:', response.status);
    return response;
  },
  (error) => {
    console.error('❌ Response erro:', {
      status: error.response?.status,
      url: error.config?.url,
      message: error.response?.data?.message
    });
    
    // Se receber 401 ou 403, redireciona para login
    if (error.response?.status === 401 || error.response?.status === 403) {
      console.log('🔄 Redirecionando para login devido a erro de auth');
      localStorage.removeItem('token');
      
      // Evita loop se já estiver na página de login
      if (router.currentRoute.value.path !== '/login') {
        router.push('/login');
      }
    }
    
    return Promise.reject(error);
  }
);

export default http;
