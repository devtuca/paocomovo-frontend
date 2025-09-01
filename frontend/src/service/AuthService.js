import http from '@/http_common.js';

class AuthService {
  
  // Registra novo usuário
  async register(userData) {
    try {
      const response = await http.post('/api/auth/register', userData);
      return response.data;
    } catch (error) {
      console.error('Erro no registro:', error);
      throw error;
    }
  }

  // Faz login
  async login(credentials) {
    try {
      const response = await http.post('/api/auth/login', credentials);
      
      if (response.data.success) {
        // Salva dados do usuário logado (sem localStorage)
        this.currentUser = response.data.user;
        this.isAuthenticated = true;
      }
      
      return response.data;
    } catch (error) {
      console.error('Erro no login:', error);
      throw error;
    }
  }

  // Faz logout
  logout() {
    this.currentUser = null;
    this.isAuthenticated = false;
  }

  // Verifica se está autenticado
  isLoggedIn() {
    return this.isAuthenticated || false;
  }

  // Pega usuário atual
  getCurrentUser() {
    return this.currentUser || null;
  }

  // Verifica se é admin
  isAdmin() {
    return this.currentUser && this.currentUser.role === 'ADMIN';
  }
}

export default new AuthService();