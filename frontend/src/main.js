import { createApp } from 'vue'
import App from './App.vue'
import VMask from '@ssibrahimbas/v-mask';
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import disableButtonsMixin from '../mixin/blockButtons.js';
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'
import router from './router'
import { Money3Directive } from 'v-money3'
import emailjs from '@emailjs/browser'

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
})



createApp(App)
  .use(emailjs)
  .mixin(disableButtonsMixin)
  .use(Money3Directive)
  .use(VMask)
  .use(vuetify)
  .use(router).mount('#app')
