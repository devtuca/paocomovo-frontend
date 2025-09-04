import http from '../http_common.js';
import router from '../router/index.js'

class AuthService {

  async handleLogin(credentials) {
    try {
      console.log('🔐 Fazendo login...', credentials);

      // ✅ MUDANÇA: Enviar "email" ao invés de "username"
      const response = await http.post('/auth/login', {
        email: credentials.username,    // ← CORREÇÃO AQUI
        password: credentials.password
      });

      router.push('/home')
      console.log('✅ Login realizado com sucesso:', response.data);

      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify({
          name: response.data.name,
          email: credentials.username
        }));
        console.log('💾 Dados salvos no localStorage');
      }

      return response.data;

    } catch (error) {
      console.error('❌ Erro no login:', {
        status: error.response?.status,
        message: error.response?.data?.message || error.message,
        data: error.response?.data
      });

      throw error;
    }
  }

  // ... resto dos métodos permanecem iguais
}

export default new AuthService();