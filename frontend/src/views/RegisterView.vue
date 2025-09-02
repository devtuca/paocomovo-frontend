<template>
  <v-app>
    <v-main>
      <v-container fill-height fluid>
        <v-row class="ma-0 pa-0" justify="center">
          <v-col cols="12" sm="8" md="6" lg="4">
            <v-card class="pa-4 elevation-8">
              <v-card-title class="text-center">
                <strong>Menu de Registro</strong>
              </v-card-title>

              <div class="default-credentials">
                Lorem Ipsum é apenas um texto fictício comumente usado na indústria de impressão e
                composição desde os anos 1500, quando um tipógrafo desconhecido pegou uma galera de
                tipos e
              </div>

              <v-card-text>
                <PangareField v-model="credentials.username" prepend-icon="mdi-account-circle" valueLabel="Usuário" />
                <PangareField v-model="credentials.password" prepend-icon="mdi-lock" type="password"
                  valueLabel="Senha" />
                <PangareField v-model="credentials.email" prepend-icon="mdi-email" type="email" valueLabel="E-mail" />

                <v-btn color="success" block class="mb-4" @click="teste">
                  Registrar
                </v-btn>
                <!-- <v-btn color="success" block class="mb-4" @click="onRegister">
                  Registrar
                </v-btn> -->

                Já tem conta? Clique <a href="/login">AQUI</a> para se autenticar.

                <v-alert v-if="this.credentials.error" type="warning" dense class="mt-2">
                  Por favor preencha todos os campos!
                </v-alert>

              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- <v-dialog v-model="isConfirming" persistent max-width="400">
          <v-card>
            <v-card-title class="headline text-center">
              Confirmação de Token
            </v-card-title>

            <v-card-text class="text-center">

              <v-spacer></v-spacer>
              Digite o token enviado para o email {{ this.credentials.email }}
              <v-spacer></v-spacer>
              <PangareField v-model="credentials.token">Digite aqui</PangareField>
            </v-card-text>
            <v-card-text>




              <v-alert v-if="error" type="error" dense class="mt-2">
                Token incorreto.
              </v-alert>
            </v-card-text>
            <v-card-actions>



              <v-btn color="grey" text @click="isConfirming = false">
                Cancelar
              </v-btn>

              <v-btn color="success" :loading="authing" @click="onValidateToken">
                {{ authing ? "Validando..." : "Validar" }}
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog> -->
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import PangareField from '@/components/PangareField.vue';
import AuthService from '@/service/AuthService';
import random from 'random-string-generator';

export default {
  components: {
    PangareField,
  },
  data() {
    return {
      credentials: {
        username: '',
        password: '',
        email: '',
        token: '',
        error: false,
      },
      isConfirming: false,
      authing: false,
      error: false,
      generatedToken: '',
    };
  },
  methods: {

    openCount() {
      this.credentials.error = true;
      setTimeout(() => {
        this.credentials.error = false;
      }, 5000);
    },

    teste() {
      console.log('Senha: ' + this.credentials.username)
      console.log('Password: ' + this.credentials.password)
      AuthService.register(this.credentials)
    },


    register() {
      try {
        console.log('enviado pro back: ' + this.credentials)
        AuthService.register(this.credentials)
      } catch (e) {
        console.error('deu erro')
      }
    },
    onRegister() {

      // if (!this.credentials.username || !this.credentials.password || !this.credentials.email) {
      //   this.openCount();
      //   return;
      // }

      this.generatedToken = random(5, 'scoped:ABCDEF');
      console.log("Token gerado:", this.generatedToken);
      this.isConfirming = true;
      this.error = false;
      this.credentials.token = '';
    },
    onValidateToken() {

      if (!this.credentials) {
        this.openCount();
      }
      if (this.credentials.token !== this.generatedToken) {
        this.error = true;
        console.log('Token incorreto');
      } else {
        this.error = false;
        this.authing = true;
        console.log('Token correto');
        setTimeout(() => {
          this.authing = false;
          this.isConfirming = false;
          this.$emit('registered', {
            username: this.credentials.username,
            email: this.credentials.email,
          });
          this.$router.push('/login');
        }, 1000);
      }
    },
  },
};
</script>

<style scoped>
.default-credentials {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 3px;
  margin-bottom: 1.5rem;
  border-left: 4px solid #4caf50;
}
</style>
