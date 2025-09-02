import AuthService from '@/service/AuthService'

export default {
  computed: {
    isAuthenticated() {
      // Substitua com a lógica real de verificação de autenticação
      return AuthService.isAuthenticated;
    }
  },
  directives: {
    disable: {
      beforeMount(el, binding) {
        if (!binding.value) {
          el.setAttribute('disabled', 'true');
        }
      }
    }
  }
};
