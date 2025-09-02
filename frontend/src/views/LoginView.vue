<template>
  <v-app>
    <v-main>
      <v-container fill-height fluid>
        <v-row class="ma-0 pa-0" justify="center" align="center">
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 elevation-10">
              <v-card-title class="text-h6 text-center">
                Login
              </v-card-title>

              <div class="default-credentials3 text-center mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry...
              </div>

              <v-form ref="form" v-model="formValid" lazy-validation>
                <v-text-field v-model="credentials.username" label="Usuário" prepend-icon="mdi-account-circle"
                  :rules="[v => !!v || 'Usuário é obrigatório']" required />
                <v-text-field v-model="credentials.password" label="Senha" prepend-icon="mdi-lock" type="password"
                  :rules="[v => !!v || 'Senha é obrigatória']" required />

                <v-btn color="primary" block class="my-4" :loading="isLoading" :disabled="!formValid || isLoading"
                  @click="teste()">
                  {{ isLoading ? 'Logando...' : 'Entrar' }}
                </v-btn>
              </v-form>

              <div class="text-center">
                <small>
                  Não tem conta? Clique
                  <a href="/register">AQUI</a>
                  para se registrar.
                </small>
              </div>

              <v-alert v-if="message" :type="messageType" dense class="mt-4">
                {{ message }}
              </v-alert>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import AuthService from '@/service/AuthService';

export default {

  data() {
    return {
      credentials: {
        username: 'salve',
        password: 'salve',
      },
      isLoading: false,
      message: '',
      messageType: 'error',
      formValid: false,
    };
  },

  methods: {
    teste() {
      try {
        AuthService.loginTeste(this.credentials)

      } catch (error) {
        console.error(error, 'deu erro')
      }
    },
    async handleLogin() {

      this.isLoading = true;
      this.clearMessage();

      setTimeout(async () => {
        try {
          const response = await AuthService.login(this.credentials);
          console.log('response' + response)
          if (response.success) {
            this.showMessage('Login realizado com sucesso!', 'success');
            this.$emit('login-success', response.user);
          } else {
            this.showMessage(response.message || 'Erro no login', 'error');
          }
        } catch (err) {
          console.error('Erro no login:', err);
          if (err.code === 'ERR_NETWORK') {
            this.showMessage('Erro de conexão – Verifique o backend', 'error');
          } else if (err.response?.data?.message) {
            this.showMessage(err.response.data.message, 'error');
          } else {
            this.showMessage('Erro inesperado. Tente novamente.', 'error');
          }
        } finally {
          this.$router.push('/home')
          this.isLoading = false;
        }
      }, 500);
    },

    showMessage(text, type) {
      this.message = text;
      this.messageType = type;
      setTimeout(() => this.clearMessage(), 5000);
    },

    clearMessage() {
      this.message = '';
    },

  },
};
</script>

<style scoped>
.default-credentials3 {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 3px;
  margin-bottom: 1rem;
  border-left: 4px solid #007bff;
}
</style>
