<template>
  <div class="login-container">
    <div class="login-card">
      <h2>Login</h2>
      
      <!-- Credenciais padrão -->
      <div class="default-credentials">
        <h4>Credenciais Padrão:</h4>
        <p><strong>Admin:</strong> admin / 123456</p>
        <p><strong>User:</strong> user / 123456</p>
      </div>
      
      <!-- Formulário -->
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="username">Usuário:</label>
          <input
            type="text"
            id="username"
            v-model="credentials.username"
            required
            placeholder="Digite seu usuário"
          />
        </div>
        
        <div class="form-group">
          <label for="password">Senha:</label>
          <input
            type="password"
            id="password"
            v-model="credentials.password"
            required
            placeholder="Digite sua senha"
          />
        </div>
        
        <button type="submit" :disabled="isLoading" class="login-button">
          {{ isLoading ? 'Fazendo login...' : 'Entrar' }}
        </button>
      </form>
      
      <!-- Mensagens -->
      <div v-if="message" :class="messageClass">
        {{ message }}
      </div>
      
      <!-- Botões de teste rápido -->
      <div class="quick-login">
        <h4>Login Rápido:</h4>
        <button @click="quickLogin('admin')" class="quick-btn admin">Login Admin</button>
        <button @click="quickLogin('user')" class="quick-btn user">Login User</button>
      </div>
      
      <!-- Link para registro -->
      <div class="register-link">
        <p>Não tem conta? <a href="#" @click="$emit('show-register')">Registre-se</a></p>
      </div>
    </div>
  </div>
</template>

<script>
import AuthService from '../service/AuthService';

export default {
  emits: ['login-success', 'show-register'],
  data() {
    return {
      credentials: {
        username: '',
        password: ''
      },
      message: '',
      messageType: 'error',
      isLoading: false
    };
  },
  computed: {
    messageClass() {
      return `message ${this.messageType}`;
    }
  },
  methods: {
    async handleLogin() {
      if (!this.credentials.username || !this.credentials.password) {
        this.showMessage('Por favor, preencha todos os campos', 'error');
        return;
      }

      this.isLoading = true;
      this.message = '';

      try {
        const response = await AuthService.login(this.credentials);
        
        if (response.success) {
          this.showMessage('Login realizado com sucesso!', 'success');
          this.$emit('login-success', response.user);
        } else {
          this.showMessage(response.message || 'Erro no login', 'error');
        }
      } catch (error) {
        console.error('Erro no login:', error);
        
        if (error.code === 'ERR_NETWORK') {
          this.showMessage('❌ Erro de conexão - Verifique se o backend está rodando', 'error');
        } else if (error.response?.data?.message) {
          this.showMessage(error.response.data.message, 'error');
        } else {
          this.showMessage('Erro inesperado. Tente novamente.', 'error');
        }
      } finally {
        this.isLoading = false;
      }
    },

    quickLogin(userType) {
      this.credentials.username = userType;
      this.credentials.password = '123456';
      this.handleLogin();
    },

    showMessage(text, type) {
      this.message = text;
      this.messageType = type;
      
      // Remove mensagem após 5 segundos
      setTimeout(() => {
        this.message = '';
      }, 5000);
    }
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.login-card h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
  font-weight: 600;
}

.default-credentials {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  border-left: 4px solid #007bff;
}

.default-credentials h4 {
  margin: 0 0 0.5rem 0;
  color: #007bff;
  font-size: 0.9rem;
}

.default-credentials p {
  margin: 0.25rem 0;
  font-size: 0.85rem;
  color: #666;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #555;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.login-button {
  width: 100%;
  padding: 0.75rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-button:hover:not(:disabled) {
  background: #0056b3;
}

.login-button:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.message {
  padding: 0.75rem;
  border-radius: 6px;
  margin: 1rem 0;
  text-align: center;
  font-weight: 500;
}

.message.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.message.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.quick-login {
  margin: 1.5rem 0;
  text-align: center;
}

.quick-login h4 {
  margin-bottom: 0.75rem;
  color: #666;
  font-size: 0.9rem;
}

.quick-btn {
  margin: 0 0.5rem;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.3s;
}

.quick-btn.admin {
  background: #dc3545;
  color: white;
}

.quick-btn.admin:hover {
  background: #c82333;
}

.quick-btn.user {
  background: #28a745;
  color: white;
}

.quick-btn.user:hover {
  background: #218838;
}

.register-link {
  text-align: center;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
}

.register-link a {
  color: #007bff;
  text-decoration: none;
  font-weight: 500;
}

.register-link a:hover {
  text-decoration: underline;
}
</style>