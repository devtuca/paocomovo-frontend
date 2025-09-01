import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/CriarFuncionarioView.vue'
import ClientesView from '../views/ClientesView.vue'
import CriarClienteView from '../views/CriarClienteView.vue'
import CriarFuncionarioView from '../views/CriarFuncionarioView.vue'
import FuncionariosView from '@/views/FuncionariosView.vue'
import CobrancasView from '@/views/CobrancasView.vue'
import InvoicesView from '../views/InvoicesView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'

const routes = [

  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/member/:id?', name: 'Home', component: HomeView },
  { path: '/clientes', name: 'Perfil', component: ClientesView },
  { path: '/payment', name: 'Sobre', component: InvoicesView },
  { path: '/funcionarios', name: 'Funcionarios', component: FuncionariosView },
  { path: '/criarCliente/:id?', name: 'criarCliente', component: CriarClienteView },
  { path: '/criarFuncionario/:id?', name: 'criarFuncionario', component: CriarFuncionarioView },
  { path: '/burro/:id?', name: 'cobrancas', component: CobrancasView }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
