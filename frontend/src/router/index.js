import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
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
  { path: '/home', name: 'Home', component: HomeView, meta: { requiresAuth: true } },
  // { path: '/member/:id?', name: 'Member', component: HomeView, meta: { requiresAuth: true } },
  { path: '/clientes', name: 'Perfil', component: ClientesView, meta: { requiresAuth: true } },
  { path: '/payment', name: 'Payment', component: InvoicesView, meta: { requiresAuth: true } },
  { path: '/funcionarios', name: 'Funcionarios', component: FuncionariosView, meta: { requiresAuth: true } },
  { path: '/criarCliente/:id?', name: 'criarCliente', component: CriarClienteView, meta: { requiresAuth: true } },
  { path: '/criarFuncionario/:id?', name: 'criarFuncionario', component: CriarFuncionarioView, meta: { requiresAuth: true } },
  { path: '/burro/:id?', name: 'cobrancas', component: CobrancasView, meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  if (to.meta.requiresAuth && !token) {
    alert('Faça login para acessar esta página!');
    next('/login');
  } else {
    next();
  }
});
export default router
