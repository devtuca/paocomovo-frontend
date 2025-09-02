import http from '@/http_common.js';

class AuthService {

  async register(userData) {
    try {
      console.log(' userdata : ' + userData.data)
      const response = await http.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      console.error('Erro no registro:', error);
      throw error;
    }
  }

  async loginTeste(credentials) {
    console.log('credentials: ' + credentials)
    const response = await http.post('/auth/login', credentials);
    console.log('response: ' + response)
    console.log('response.data: ' + response.data)
    console.log('token: ' + response.data.token)
  }

  // Faz login e salva token
  async login(credentials) {
    console.log('credenciais:' + credentials)
    try {
      const response = await http.post('/auth/login', credentials);

      console.log

      console.log('Responsa1: ' + response)
      // JWT retornado do backend
      const token = response.data.token;
      console.log('Responsa2: ' + token)
      if (token) {
        localStorage.setItem("token", token);
        this.isAuthenticated = true;

        // Se quiser, você pode decodificar o token para pegar info do usuário
        const payload = JSON.parse(atob(token.split('.')[1]));
        this.currentUser = {
          username: payload.sub,
          role: payload.role || 'USER' // depende do que você colocou no JWT
        };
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
    localStorage.removeItem("token");
  }

  // Verifica se está autenticado
  isLoggedIn() {
    return !!localStorage.getItem("token");
  }

  // Pega usuário atual
  getCurrentUser() {
    return this.currentUser || null;
  }

  // Verifica se é admin
  isAdmin() {
    return this.currentUser && this.currentUser.role === 'ADMIN';
  }

  // Retorna token
  getToken() {
    return localStorage.getItem("token");
  }
}

export default new AuthService();
