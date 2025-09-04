<template>
  <v-app>
    <!-- Barra de navegação -->
    <v-app-bar v-if="isLogged()" app color="primary" dark>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-toolbar-title>PANGARÉ</v-toolbar-title>
      <v-spacer></v-spacer>

      <!-- Botões de navegação -->
      <v-btn variant="text" to="/home" prepend-icon="mdi-home">Home</v-btn>
      <v-btn variant="text" to="/clientes" prepend-icon="mdi-account">Clientes</v-btn>
      <v-btn variant="text" to="/payment" prepend-icon="mdi-information">Sobre</v-btn>
      <v-btn variant="text" v-if="isLogged()" @click="logout()" color="red"
        prepend-icon="mdi-door-open">Deslogar</v-btn>
    </v-app-bar>

    <!-- Drawer de navegação -->
    <v-navigation-drawer v-model="drawer" app temporary>
      <v-list>
        <v-list-item link prepend-icon="mdi-home" to="/home" title="Home" />
        <v-list-item link prepend-icon="mdi-account" to="/clientes" title="Clientes" />
        <v-list-item link prepend-icon="mdi-account-circle" v-if="isLogged()" to="/funcionarios" title="Funcionários" />
        <v-list-item link prepend-icon="mdi-account-multiple-plus" v-if="isLogged()" to="/criarCliente"
          title="Novo cliente" />
        <v-list-item link prepend-icon="mdi-account-multiple-plus" v-if="isLogged()" to="/criarFuncionario"
          title="Novo funcionário" />

      </v-list>
    </v-navigation-drawer>

    <!-- Conteúdo principal -->
    <v-main>
      <v-container class="mt-4">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script>

import AuthService from './service/AuthService';

export default {
  data() {
    return {
      drawer: false,
    };
  },

  methods: {

    isLogged() {
      const teste = localStorage.getItem("token") != null;
      console.log(teste)
      return localStorage.getItem("token") != null;
    },

    logout() {
      AuthService.logout();


    },



  }

}
</script>
