<template>
  <v-container fluid class="fill-height">
    <v-row justify="center" align="center" class="fill-height">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="elevation-8 pa-4">
          <v-card-title class="text-center">
            <h2 class="text-h4 mb-4">Login</h2>
          </v-card-title>
          
          <!-- Credenciais padrão -->
          <v-alert
            type="info"
            variant="tonal"
            class="mb-6"
            border="start"
          >
            <v-alert-title>Credenciais Padrão:</v-alert-title>
            <div class="mt-2">
              <strong>Admin:</strong> admin / 123456<br>
              <strong>User:</strong> user / 123456
            </div>
          </v-alert>
          
          <v-card-text>
            <v-form @submit.prevent="handleLogin" ref="loginForm">
              <v-text-field
                v-model="credentials.username"
                label="Usuário"
                prepend-icon="mdi-account"
                variant="outlined"
                required
                :rules="[rules.required]"
                class="mb-3"
              />
              
              <v-text-field
                v-model="credentials.password"
                label="Senha"
                prepend-icon="mdi-lock"
                type="password"
                variant="outlined"
                required
                :rules="[rules.required]"
                class="mb-4"
              />
              
              <v-btn
                type="submit"
                block
                color="primary"
                size="large"
                :loading="isLoading"
                class="mb-4"
              >
                Entrar
              </v-btn>
            </v-form>
            
            <!-- Mensagens -->
            <v-alert
              v-if="message"
              :type="messageType"
              variant="tonal"
              closable
              @click:close="message = ''"
              class="mb-4"
            >
              {{ message }}
            </v-alert>
            
            <!-- Botões de login rápido -->
            <v-divider class="mb-4" />
            
            <div class="text-center mb-4">
              <v-chip-group>
                <v-chip
                  color="red"
                  @click="quickLogin('admin')"
                  variant="flat"
                  prepend-icon="mdi-shield-account"
                >
                  Login Admin
                </v-chip>
                <v-chip
                  color="green"
                  @click="quickLogin('user')"
                  variant="flat"
                  prepend-icon="mdi-account"
                >
                  Login User
                </v-chip>
              </v-chip-group>
            </div>
            
            <!-- Link para registro -->
            <v-divider class="mb-4" />
            <div class="text-center">
              <span class="text-body-2">Não tem conta? </span>
              <v-btn
                variant="text"
                color="primary"
                @click="$emit('show-register')"
                size="small"
              >
                Registre-se
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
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
      isLoading: false,
      rules: {
        required: value => !!value || 'Campo obrigatório'
      }
    };
  },
  methods: {
    async handleLogin() {
      const { valid } = await this.$refs.loginForm.validate();
      if (!valid) return;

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