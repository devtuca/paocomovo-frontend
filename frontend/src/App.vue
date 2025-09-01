<template>
  <v-app>
    <!-- Barra de navegação -->
    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-toolbar-title>PANGARÉ</v-toolbar-title>
      <v-spacer></v-spacer>

      <!-- Botões de navegação -->
      <v-btn variant="text" to="/" prepend-icon="mdi-home">Home</v-btn>
      <v-btn variant="text" to="/clientes" prepend-icon="mdi-account">Clientes</v-btn>
      <v-btn variant="text" to="/payment" prepend-icon="mdi-information">Sobre</v-btn>
    </v-app-bar>

    <!-- Drawer de navegação -->
    <v-navigation-drawer v-model="drawer" app temporary>
      <v-list>
        <v-list-item link prepend-icon="mdi-home" to="/home" title="Home" />
        <v-list-item link prepend-icon="mdi-account" to="/clientes" title="Clientes" />
        <v-list-item link prepend-icon="mdi-account-circle" to="/funcionarios" title="Funcionários" />
        <v-list-item link prepend-icon="mdi-plus" to="/criarCliente" title="Novo cliente" />
        <v-list-item link prepend-icon="mdi-plus" to="/criarFuncionario" title="Novo funcionário" />
        <v-list-item link prepend-icon="mdi-plus" to="/burro" title="Novo BUGADO" />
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
export default {
  data() {
    return {
      drawer: false
    };
  }
}
</script>
