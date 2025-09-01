<script>

import OrderService from "../service/OrderService";

export default {
  data() {
    return {
      drawer: false,
      orders: []
    };
  },
  created() {
    this.fetchProducts();
  },
  methods: {

    onClick() {
      console.log('clicado')
    },

    toggleOpen() {
      this.drawer = !this.drawer;
    },

    fetchProducts() {
      OrderService.getAll()
        .then(res => {
          this.orders = res.data;
          console.log(res.data)
        })
        .catch(err => console.error(err));
    },

    remove(id) {
      OrderService.delete(id)
        .then(() => this.fetchProducts())
        .catch(err => console.error(err));
    },

    edit(id) {
      this.$router.push(`/edit/${id}`);
    }
  }
};

</script>

<template>
  <v-app>
    <!-- Barra de navegação -->
    <v-app-bar app color="primary" dark>
      <!-- Ícone de menu hambúrguer -->
      <v-app-bar-nav-icon @click="toggleOpen()" />

      <!-- Logo / Título -->
      <v-toolbar-title>Meu App</v-toolbar-title>

      <v-spacer></v-spacer>

      <!-- Ícones de navegação -->
      <v-btn icon>
        <v-icon>mdi-home</v-icon>
      </v-btn>
      <v-btn icon>
        <v-icon>mdi-account</v-icon>
      </v-btn>

      <!-- Dropdown de usuário -->
      <v-menu>
        <template v-slot:activator="{ on, attrs }">
          <v-btn icon v-bind="attrs" v-on="on">
            <v-icon>mdi-menu-down</v-icon>
          </v-btn>
        </template>

        <v-list>
          <v-list-item prepend-icon="mdi-cog" title="Configurações">
            <v-list-item-action>
              dddd
            </v-list-item-action>
          </v-list-item>
          <v-list-item prepend-icon="mdi-logout" title="Sair" />
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- Menu lateral responsivo -->
    <v-navigation-drawer v-model="drawer" app temporary>
      <v-list>
        <router-view></router-view>
        <v-list-item prepend-icon="mdi-home" title="Home" />
        <v-list-item prepend-icon="mdi-account" title="Perfil" />
        <v-list-item prepend-icon="mdi-information" title="Sobre" />
        <button to="/criarCliente">SALVE</button>
      </v-list>
    </v-navigation-drawer>

    <!-- Conteúdo principal -->
    <v-main>
      <v-container class="text-center">
        <h1>Bem-vindo ao Vuetify 3</h1>
        <p>Navbar responsiva com ícones do mdi</p>
      </v-container>
    </v-main>
  </v-app>
</template>
