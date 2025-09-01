import { createApp } from 'vue'
import App from './App.vue'
import VMask from '@ssibrahimbas/v-mask';
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'
import router from './router'
import { Money3Directive } from 'v-money3'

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

  .use(Money3Directive)
  .use(VMask)
  .use(vuetify)
  .use(router).mount('#app')
